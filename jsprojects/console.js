console.log("running default doodlecloud.xyz console:")
console.log("hello you found the doodlecloud.xyz console!")
console.log("it's pretty useless to modfiy the site now since there's nothing on it")
console.log("info:")
console.log("os:")
function getOS() {

  if (navigator.userAgentData && navigator.userAgentData.platform) {
    return navigator.userAgentData.platform;
  }


  const userAgent = navigator.userAgent.toLowerCase();
  
  if (userAgent.includes("win")) return "OS: Windows";
  if (userAgent.includes("mac")) return "OS: macOS";
  if (userAgent.includes("linux")) return "OS: Linux";
  if (userAgent.includes("android")) return "OS: Android";
  if (userAgent.includes("iphone") || userAgent.includes("ipad")) return "OS: iOS";

  return "Unknown OS";
}
const today = new Date().toISOString().split('T')[0];
console.log(getOS());
console.log("date is:")
console.log(today);
