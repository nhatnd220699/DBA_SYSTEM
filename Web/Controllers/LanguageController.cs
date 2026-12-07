using System;
using System.Web;
using System.Web.Mvc;

namespace Web.Controllers
{
    [AllowAnonymous]
    public class LanguageController : Controller
    {
        public ActionResult Change(string lang)
        {
            if (!string.IsNullOrEmpty(lang))
            {
                // Set the culture in a cookie
                HttpCookie cookie = new HttpCookie("lang")
                {
                    Value = lang,
                    Expires = DateTime.Now.AddYears(1)
                };
                Response.Cookies.Add(cookie);
            }

            return Redirect(Request.UrlReferrer.ToString());

           // var supportedLanguages = new[]
           //{
           //     "vi-VN",
           //     "en-US",
           //     "zh-CN"
           // };

           // if (!string.IsNullOrEmpty(lang) &&
           //     Array.Exists(supportedLanguages,
           //         x => x.Equals(lang, StringComparison.OrdinalIgnoreCase)))
           // {
           //     HttpCookie cookie = new HttpCookie("lang")
           //     {
           //         Value = lang,
           //         Expires = DateTime.Now.AddYears(1),
           //         Path = "/"
           //     };

           //     Response.Cookies.Add(cookie);
           // }

           // // Quay lại trang trước đó
           // if (Request.UrlReferrer != null &&
           //     Url.IsLocalUrl(Request.UrlReferrer.PathAndQuery))
           // {
           //     return Redirect(Request.UrlReferrer.PathAndQuery);
           // }

           // return RedirectToAction("Login", "Auth");
        }
    }
}