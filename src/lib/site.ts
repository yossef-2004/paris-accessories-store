export const site = {
  name: "باريس لتجارة اكسسوارات الموبايل جملة",
  shortName: "باريس",
  tagline: "إكسسوارات الموبايل بالجملة في بغداد",
  phoneDisplay: "0774 747 4735",
  phoneTel: "+9647747474735",
  whatsappNumber: "9647747474735",
  facebook: "https://www.facebook.com/share/1JkGB2G77u/",
  mapLink:
    "https://www.bing.com/maps/search?q=33.342098%2C44.393082&cp=33.342098~44.393082&lvl=16",
  mapEmbed:
    "https://www.bing.com/maps/embed?h=420&w=800&cp=33.342098~44.393082&lvl=16&typ=d&sty=r&src=SHELL&FORM=MBEDV8",
  address: "بغداد، العراق",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
