(function (global) {
    "use strict";

    const FloatingUI = global.FloatingUIDOM;

    if (!FloatingUI) {
        console.error("Floating UI is not loaded.");
        return;
    }

    const tooltip = document.getElementById("app-tooltip");
    const content = document.getElementById("app-tooltip-content");
    const arrow = document.getElementById("app-tooltip-arrow");

    if (!tooltip || !content || !arrow) return;

    const TOOLTIP_ID = tooltip.id;

    let activeElement = null;
    let hoveredElement = null;
    let focusedElement = null;
    let cleanup = null;
    let updateId = 0;

    function getTooltipElement(element) {
        if (!(element instanceof Element)) return null;
        return element.closest("[data-tooltip]");
    }

    function addDescription(element) {
        const ids = (element.getAttribute("aria-describedby") || "")
            .split(/\s+/)
            .filter(Boolean);

        if (!ids.includes(TOOLTIP_ID)) {
            ids.push(TOOLTIP_ID);
        }

        element.setAttribute("aria-describedby", ids.join(" "));
    }

    function removeDescription(element) {
        const ids = (element.getAttribute("aria-describedby") || "")
            .split(/\s+/)
            .filter(id => id && id !== TOOLTIP_ID);

        if (ids.length) {
            element.setAttribute("aria-describedby", ids.join(" "));
        } else {
            element.removeAttribute("aria-describedby");
        }
    }

    async function updatePosition(element, currentId) {
        const result = await FloatingUI.computePosition(
            element,
            tooltip,
            {
                placement: "top",
                strategy: "fixed",
                middleware: [
                    FloatingUI.offset(8),
                    FloatingUI.flip(),
                    FloatingUI.shift({ padding: 8 }),
                    FloatingUI.arrow({ element: arrow })
                ]
            }
        );

        // Bỏ qua kết quả cũ nếu tooltip đã chuyển sang phần tử khác.
        if (currentId !== updateId || activeElement !== element) {
            return;
        }

        const { x, y, placement, middlewareData } = result;

        Object.assign(tooltip.style, {
            left: `${x}px`,
            top: `${y}px`
        });

        const arrowData = middlewareData.arrow || {};
        const side = placement.split("-")[0];

        const staticSide = {
            top: "bottom",
            right: "left",
            bottom: "top",
            left: "right"
        }[side];

        Object.assign(arrow.style, {
            left: arrowData.x != null ? `${arrowData.x}px` : "",
            top: arrowData.y != null ? `${arrowData.y}px` : "",
            right: "",
            bottom: "",
            [staticSide]: "-4px"
        });
    }

    function hide() {
        if (!activeElement) return;

        const previousElement = activeElement;

        activeElement = null;
        updateId++;

        tooltip.classList.remove("show");
        removeDescription(previousElement);

        if (cleanup) {
            cleanup();
            cleanup = null;
        }
    }

    function show(element) {
        if (!element) {
            hide();
            return;
        }

        if (activeElement === element) return;

        hide();

        activeElement = element;

        const monitor = element.dataset.monitor;
        const tooltipData = window.DPA_STATUS[monitor];

        if (tooltipData && monitor === 'tuning_sql') {
            content.innerHTML = `
                <div>Turning status: ${tooltipData["tuning_status"]}</div>
                <div>Critial: ${tooltipData["critical_query_count"]}</div>
                <div>Warning: ${tooltipData["warning_query_count"]}</div>
                <div>Normal: ${tooltipData["normal_query_count"]}</div>
                <div>Low: ${tooltipData["low_sample_query_count"]}</div>
                <div>No base: ${tooltipData["no_baseline_query_count"]}</div>
                <div>No execution: ${tooltipData["no_execution_query_count"]}</div>
                <div>Max regression ratio: ${tooltipData["max_regression_ratio"]}</div>
            `;
        }
        else if (tooltipData && monitor === 'cpu') {
            content.innerHTML = `
                <div>CPU status: ${tooltipData["cpu_status"]}</div>
                <div>CPU Avg: ${tooltipData["cpu_avg"]}</div>
                <div>CPU Max: ${tooltipData["cpu_max"]}</div>
            `;
        }
        else if (tooltipData && monitor === 'disk') {
            content.innerHTML = `
                <div>Status: ${tooltipData["disk_status"]}</div>
                <div>Read latency Avg: ${tooltipData["disk_read_latency_avg"]}</div>
                <div>Read latency Max: ${tooltipData["disk_read_latency_max"]}</div>
                <div>Write latency Avg: ${tooltipData["disk_write_latency_avg"]}</div>
                <div>Write latency Max: ${tooltipData["disk_write_latency_max"]}</div>
            `;
        }
        else if (tooltipData && monitor === 'memory') {
            content.innerHTML = `
                <div>Memory status: ${tooltipData["memory_status"]}</div>
                <div>Memory Avg: ${tooltipData["memory_avg"]}</div>
                <div>Memory Max: ${tooltipData["memory_max"]}</div>
            `;
        }

        addDescription(element);

        tooltip.classList.add("show");

        const currentId = ++updateId;

        updatePosition(element, currentId);

        cleanup = FloatingUI.autoUpdate(
            element,
            tooltip,
            () => updatePosition(element, currentId)
        );
    }

    function sync() {
        const element = hoveredElement || focusedElement;
        show(element);
    }

    // Mouse / pointer
    document.addEventListener("pointerover", event => {
        hoveredElement = getTooltipElement(event.target);
        sync();
    });

    document.addEventListener("pointerout", event => {
        const nextElement = getTooltipElement(event.relatedTarget);

        if (nextElement === hoveredElement) return;

        hoveredElement = nextElement;
        sync();
    });

    // Keyboard focus
    document.addEventListener("focusin", event => {
        focusedElement = getTooltipElement(event.target);
        sync();
    });

    document.addEventListener("focusout", event => {
        const nextElement = getTooltipElement(event.relatedTarget);

        if (nextElement === focusedElement) return;

        focusedElement = nextElement;
        sync();
    });

    // Escape để đóng tooltip
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hoveredElement = null;
            focusedElement = null;
            hide();
        }
    });

})(window);