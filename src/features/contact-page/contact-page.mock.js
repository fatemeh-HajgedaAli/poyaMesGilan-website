
const createSocial = (label, order) => ({
  url: "",
  icon: "",
  isActive: true,
  sortOrder: order,
});

export const mockContactPage = {
  phone: "",
  email: "",
  address: "",
  workingHours: "",

  socials: {
    instagram: createSocial("Instagram", 1),
    telegram: createSocial("Telegram", 2),
    whatsapp: createSocial("WhatsApp", 3),
    bale: createSocial("Bale", 4),
  },

  updatedAt: null,
};
