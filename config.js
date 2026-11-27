/* إعدادات اختيارية — التطبيق يشتغل كامل بدونها.
   لو فيه مفتاح Gemini (مجاني من Google AI Studio) حطه هنا عشان يتفعل وضع "AI حر".
   المفتاح المستخدم مقيّد بدومين الموقع فقط (HTTP referrer restriction). */
window.APP_CONFIG = {
  GEMINI_API_KEY: "",
  GEMINI_MODEL: "gemini-2.5-flash-lite",
  GEMINI_URL: "https://generativelanguage.googleapis.com/v1beta/models/"
};
