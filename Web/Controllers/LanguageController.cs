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
        }
    }
}