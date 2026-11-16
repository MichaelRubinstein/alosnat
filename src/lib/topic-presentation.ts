interface TopicPresentation {
  image: string;
  smallImage?: string;
  featureImage: string;
  catalog?: string;
}

export const topicPresentation: Record<string, TopicPresentation> = {
  'postpartum-recovery': {
    image: '/media/editorial/postpartum.jpg',
    smallImage: '/media/editorial/postpartum-720.jpg',
    featureImage: '/media/editorial/postpartum-720.jpg',
    catalog: '/prodact-department/aloe-first-and-maternity-products/',
  },
  'natural-digestive-reset-and-detox': {
    image: '/design/home-imgRectangle1.png',
    featureImage: '/media/topics/aloe-drinks.jpg',
    catalog: '/prodact-department/aloe-vera-gel-drink/',
  },
  'natural-relief-for-skin-conditions': {
    image: '/design/home-imgRectangle.png',
    featureImage: '/design/category-imgIntroImage.png',
    catalog: '/prodact-department/skin-care-based-on-aloe-vera/',
  },
  'boosting-immunity-naturally-guide': {
    image: '/media/editorial/nutrition.jpg',
    smallImage: '/media/editorial/nutrition-720.jpg',
    featureImage: '/media/editorial/nutrition-720.jpg',
    catalog: '/prodact-department/nutrition-and-supplements/',
  },
  'natural-joint-relief-and-sports-recovery': {
    image: '/media/editorial/movement.jpg',
    smallImage: '/media/editorial/movement-720.jpg',
    featureImage: '/media/editorial/movement-720.jpg',
    catalog: '/prodact-department/sport-health-and-wellness/',
  },
  'fluoride-free-natural-hygiene': {
    image: '/design/home-imgRectangle3.png',
    featureImage: '/design/home-imgRectangle3.png',
    catalog: '/prodact-department/personal-care-products/',
  },
  'build-a-wellness-business-from-home': {
    image: '/design/about-imgImage1.png',
    featureImage: '/media/topics/forever-event.jpg',
  },
};
