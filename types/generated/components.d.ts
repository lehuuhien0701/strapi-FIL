import type { Schema, Struct } from '@strapi/strapi';

export interface CardsGlobeCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_globe_cards';
  info: {
    description: '';
    displayName: 'Globe_Card';
    icon: 'dashboard';
  };
  attributes: {
    description: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
  };
}

export interface CardsGraphCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_graph_cards';
  info: {
    description: '';
    displayName: 'Graph_Card';
    icon: 'dashboard';
  };
  attributes: {
    description: Schema.Attribute.String;
    highlighted_text: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
    top_items: Schema.Attribute.Component<'items.graph-card-top-items', true>;
  };
}

export interface CardsRayCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_ray_cards';
  info: {
    description: '';
    displayName: 'Ray_Card';
    icon: 'dashboard';
  };
  attributes: {
    after_ray_items: Schema.Attribute.Component<'items.ray-items', false>;
    before_ray_items: Schema.Attribute.Component<'items.ray-items', false>;
    description: Schema.Attribute.String;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    title: Schema.Attribute.String;
  };
}

export interface CardsSocialMediaCard extends Struct.ComponentSchema {
  collectionName: 'components_cards_social_media_cards';
  info: {
    description: '';
    displayName: 'Social_Media_Card';
    icon: 'dashboard';
  };
  attributes: {
    Description: Schema.Attribute.String;
    logos: Schema.Attribute.Relation<'oneToMany', 'api::logo.logo'>;
    span: Schema.Attribute.Enumeration<['one', 'two', 'three']>;
    Title: Schema.Attribute.String;
  };
}

export interface DynamicZoneBackgroundFull extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_background_fulls';
  info: {
    displayName: 'BackgroundFull';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface DynamicZoneBannerPage extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_banner_pages';
  info: {
    displayName: 'BannerPage';
  };
  attributes: {
    background_logos: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneBannerhome extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_bannerhomes';
  info: {
    displayName: 'BannerHome';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    icon_label: Schema.Attribute.String;
    primary_button: Schema.Attribute.Component<'shared.link', false>;
    second_button: Schema.Attribute.Component<'shared.link', false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface DynamicZoneBlockCategorySingle extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_block_category_singles';
  info: {
    displayName: 'BlockCategorySingle';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    list_details: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneBlockCommitmentCard extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_block_commitment_cards';
  info: {
    displayName: 'BlockCommitmentCard';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    blockcta: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    note: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneBlockCta extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_block_ctas';
  info: {
    displayName: 'BlockCta';
  };
  attributes: {
    title: Schema.Attribute.Text;
  };
}

export interface DynamicZoneBlog extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_blogs';
  info: {
    displayName: 'Blog';
  };
  attributes: {
    layout: Schema.Attribute.Enumeration<['DefaultGrid', 'PaginatedGrid']>;
    readmore: Schema.Attribute.String;
  };
}

export interface DynamicZoneBrands extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_brands';
  info: {
    description: '';
    displayName: 'Brands';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String;
    logos: Schema.Attribute.Relation<'oneToMany', 'api::logo.logo'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneCta extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_ctas';
  info: {
    description: '';
    displayName: 'CTA';
    icon: 'cursor';
  };
  attributes: {
    CTAs: Schema.Attribute.Component<'shared.button', true>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneDetailsRealEstateBarometer
  extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_details_real_estate_barometers';
  info: {
    displayName: 'DetailsRealEstateBarometer';
  };
  attributes: {
    description: Schema.Attribute.Text;
    percen: Schema.Attribute.String;
    sub_percen: Schema.Attribute.String;
  };
}

export interface DynamicZoneFaq extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_faqs';
  info: {
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    faqs: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneFeatures extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_features';
  info: {
    description: '';
    displayName: 'Features';
    icon: 'bulletList';
  };
  attributes: {
    globe_card: Schema.Attribute.Component<'cards.globe-card', false>;
    graph_card: Schema.Attribute.Component<'cards.graph-card', false>;
    heading: Schema.Attribute.String;
    ray_card: Schema.Attribute.Component<'cards.ray-card', false>;
    social_media_card: Schema.Attribute.Component<
      'cards.social-media-card',
      false
    >;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneFormContact extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_form_contacts';
  info: {
    displayName: 'FormContact';
  };
  attributes: {
    additional_information_label: Schema.Attribute.String;
    agreement_label: Schema.Attribute.Text;
    box_right_description: Schema.Attribute.Text;
    box_right_location: Schema.Attribute.String;
    box_right_title: Schema.Attribute.String;
    email_label: Schema.Attribute.String;
    full_name_label: Schema.Attribute.String;
    list_details: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    member: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    phone_label: Schema.Attribute.String;
    purpose_label: Schema.Attribute.String;
    select_purpose: Schema.Attribute.String;
    submit_label: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneFormNextToSection extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_form_next_to_sections';
  info: {
    description: '';
    displayName: 'Form_Next_To_Section';
    icon: 'book';
  };
  attributes: {
    form: Schema.Attribute.Component<'shared.form', false>;
    heading: Schema.Attribute.String;
    section: Schema.Attribute.Component<'shared.section', false>;
    social_media_icon_links: Schema.Attribute.Component<
      'shared.social-media-icon-links',
      true
    >;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneGovernanceStructure extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_governance_structures';
  info: {
    displayName: 'governance_structure';
  };
  attributes: {
    description_box_white: Schema.Attribute.Text;
    governance_structure: Schema.Attribute.Component<
      'dynamic-zone.governance-structure-content',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    layout: Schema.Attribute.Enumeration<
      [
        'GovernanceStructure',
        'AvailableContent',
        'ObjectivesofthePartnerships',
        'ASinglePointOfContact',
      ]
    >;
    title_box_white: Schema.Attribute.String;
    title_section: Schema.Attribute.String;
  };
}

export interface DynamicZoneGovernanceStructureContent
  extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_governance_structure_contents';
  info: {
    displayName: 'governance_structure_content';
  };
  attributes: {
    description: Schema.Attribute.String;
    list_details: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneHero extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_heroes';
  info: {
    description: '';
    displayName: 'Hero';
    icon: 'layout';
  };
  attributes: {
    CTAs: Schema.Attribute.Component<'shared.button', true>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneHowItWorks extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_how_it_works';
  info: {
    description: '';
    displayName: 'How_It_Works';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'shared.steps', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneImageAddressSocial extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_image_address_socials';
  info: {
    displayName: 'ImageAddressSocial';
  };
  attributes: {
    address: Schema.Attribute.Text;
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    email: Schema.Attribute.String;
    phone_text: Schema.Attribute.String;
    social_facebook: Schema.Attribute.String;
    social_instagram: Schema.Attribute.String;
    social_x: Schema.Attribute.String;
    social_youtube: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface DynamicZoneLaunches extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_launches';
  info: {
    description: '';
    displayName: 'Launches';
    icon: 'rocket';
  };
  attributes: {
    heading: Schema.Attribute.String;
    launches: Schema.Attribute.Component<'shared.launches', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneMemberDirectoryBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_member_directory_blocks';
  info: {
    displayName: 'MemberDirectoryBlock';
  };
  attributes: {
    text_search: Schema.Attribute.String;
  };
}

export interface DynamicZoneMemberProfile extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_member_profiles';
  info: {
    displayName: 'MemberProfile';
  };
  attributes: {
    address: Schema.Attribute.String;
    company_name: Schema.Attribute.String;
    email: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    phone: Schema.Attribute.String;
  };
}

export interface DynamicZoneNewsInnovation extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_news_innovations';
  info: {
    displayName: 'NewsInnovation';
  };
  attributes: {
    background_image_box_big: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    button_link_box_big: Schema.Attribute.String;
    button_link_box1_small: Schema.Attribute.String;
    button_link_box2_small: Schema.Attribute.String;
    button_text_box_big: Schema.Attribute.String;
    button_text_box1_small: Schema.Attribute.String;
    button_text_box2_small: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    detail_icon1: Schema.Attribute.Text;
    detail_icon2: Schema.Attribute.Text;
    detail_icon3: Schema.Attribute.Text;
    icon_box_big: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    icon_box1_small: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    icon_box2_small: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    icon1: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    icon2: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    icon3: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
    title_box_big: Schema.Attribute.String;
    title_box1_small: Schema.Attribute.String;
    title_box2_small: Schema.Attribute.String;
  };
}

export interface DynamicZoneOurFoundingValues extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_our_founding_values';
  info: {
    displayName: 'OurFoundingValues';
  };
  attributes: {
    note: Schema.Attribute.Text;
    our_founding_values: Schema.Attribute.Component<
      'dynamic-zone.our-missionsin-action',
      true
    >;
    sub_title_section: Schema.Attribute.Text;
    title_section: Schema.Attribute.String;
  };
}

export interface DynamicZoneOurMissionsinAction extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_our_missionsin_actions';
  info: {
    displayName: 'OurMissionsinAction';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    sub_description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneOurRole extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_our_roles';
  info: {
    displayName: 'OurRole';
  };
  attributes: {
    blockcta: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    blockcta2: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    description: Schema.Attribute.Text;
    layout: Schema.Attribute.Enumeration<
      [
        'OurRoleSection',
        'ProgressJourneySection',
        'MissionGrid',
        'MissionGridFourColumns',
      ]
    >;
    note: Schema.Attribute.Text;
    our_missions_in_action: Schema.Attribute.Component<
      'dynamic-zone.our-missionsin-action',
      true
    >;
    title: Schema.Attribute.String;
    title_blockcta: Schema.Attribute.String;
    title_blockcta2: Schema.Attribute.String;
  };
}

export interface DynamicZoneOurServicesBox extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_our_services_boxes';
  info: {
    displayName: 'OurServicesBox';
  };
  attributes: {
    box_center_1_description: Schema.Attribute.Text;
    box_center_1_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    box_center_1_title: Schema.Attribute.String;
    box_center_2_description: Schema.Attribute.Text;
    box_center_2_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    box_center_2_title: Schema.Attribute.String;
    box_left_description: Schema.Attribute.Text;
    box_left_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    box_left_list_details: Schema.Attribute.Component<
      'dynamic-zone.block-cta',
      true
    >;
    box_left_thumbnail: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    box_left_title: Schema.Attribute.String;
    box_right_description: Schema.Attribute.Text;
    box_right_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    box_right_list_details: Schema.Attribute.Component<
      'dynamic-zone.block-cta',
      true
    >;
    box_right_thumbnail: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    box_right_title: Schema.Attribute.String;
    title_section: Schema.Attribute.String;
  };
}

export interface DynamicZonePricing extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_pricings';
  info: {
    description: '';
    displayName: 'Pricing';
    icon: 'shoppingCart';
  };
  attributes: {
    heading: Schema.Attribute.String;
    plans: Schema.Attribute.Relation<'oneToMany', 'api::plan.plan'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneRealEstateBarometer extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_real_estate_barometers';
  info: {
    displayName: 'RealEstateBarometer';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    details: Schema.Attribute.Component<
      'dynamic-zone.details-real-estate-barometer',
      true
    >;
    primary_button: Schema.Attribute.Component<'shared.link', false>;
    title: Schema.Attribute.String;
  };
}

export interface DynamicZoneRelatedArticles extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_related_articles';
  info: {
    description: '';
    displayName: 'related_articles';
    icon: 'bulletList';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneRelatedProducts extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_related_products';
  info: {
    displayName: 'Related_Products';
    icon: 'stack';
  };
  attributes: {
    heading: Schema.Attribute.String;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface DynamicZoneSectionBlock extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_section_blocks';
  info: {
    displayName: 'ImageContent';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    blockcta: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    content_bottom: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    layout: Schema.Attribute.Enumeration<['ImageLeft', 'ImageRight']>;
    note: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface DynamicZoneSectionBlockCommitmentCard
  extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_section_block_commitment_cards';
  info: {
    displayName: 'SectionBlockCommitmentCard';
  };
  attributes: {
    SectionBlockCommitmentCard: Schema.Attribute.Component<
      'dynamic-zone.block-commitment-card',
      true
    >;
  };
}

export interface DynamicZoneTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_testimonials';
  info: {
    description: '';
    displayName: 'Testimonials';
    icon: 'emotionHappy';
  };
  attributes: {
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface DynamicZoneThreePillarsSection extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_three_pillars_sections';
  info: {
    displayName: 'ThreePillarsSection';
  };
  attributes: {
    box1_description: Schema.Attribute.Text;
    box1_icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    box1_title: Schema.Attribute.String;
    box2_description: Schema.Attribute.Text;
    box2_icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    box2_title: Schema.Attribute.String;
    box3_description: Schema.Attribute.String;
    box3_icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    box3_title: Schema.Attribute.String;
    description_section: Schema.Attribute.Text;
    title_section: Schema.Attribute.String;
  };
}

export interface DynamicZoneWhyJoin extends Struct.ComponentSchema {
  collectionName: 'components_dynamic_zone_why_joins';
  info: {
    displayName: 'WhyJoin';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    blockcta: Schema.Attribute.Component<'dynamic-zone.block-cta', true>;
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    description_top_section: Schema.Attribute.Text;
    icon_comment: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    icon_text: Schema.Attribute.String;
    link_members_directory: Schema.Attribute.String;
    list_details_top_section: Schema.Attribute.Component<
      'dynamic-zone.block-cta',
      true
    >;
    pmembers_directory_search: Schema.Attribute.Enumeration<['show', 'hide']>;
    text_search_members_directory: Schema.Attribute.String;
    title: Schema.Attribute.String;
    title_top_section: Schema.Attribute.String;
  };
}

export interface GlobalContactform extends Struct.ComponentSchema {
  collectionName: 'components_global_contactforms';
  info: {
    displayName: 'contactform';
  };
  attributes: {};
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    description: '';
    displayName: 'Footer';
    icon: 'apps';
  };
  attributes: {
    address: Schema.Attribute.Text;
    copyright: Schema.Attribute.Text;
    designed_developed_by: Schema.Attribute.Text;
    email: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    menu_footer: Schema.Attribute.Component<'shared.link', true>;
    phone: Schema.Attribute.String;
    social: Schema.Attribute.Component<'global.social', true>;
  };
}

export interface GlobalNavbar extends Struct.ComponentSchema {
  collectionName: 'components_global_navbars';
  info: {
    displayName: 'Navbar';
    icon: 'bold';
  };
  attributes: {
    left_navbar_items: Schema.Attribute.Component<'shared.link', true>;
    logo: Schema.Attribute.Relation<'oneToOne', 'api::logo.logo'>;
    right_navbar_items: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface GlobalSocial extends Struct.ComponentSchema {
  collectionName: 'components_global_socials';
  info: {
    displayName: 'Social';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
  };
}

export interface ItemsGraphCardTopItems extends Struct.ComponentSchema {
  collectionName: 'components_items_graph_card_top_items';
  info: {
    displayName: 'Graph_Card_Top_Items';
    icon: 'bulletList';
  };
  attributes: {
    number: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ItemsInput extends Struct.ComponentSchema {
  collectionName: 'components_items_inputs';
  info: {
    description: '';
    displayName: 'Input';
    icon: 'apps';
  };
  attributes: {
    name: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<
      [
        'text',
        'email',
        'password',
        'submit',
        'textarea',
        'button',
        'checkbox',
        'color',
        'date',
        'datetime-local',
        'file',
        'hidden',
        'image',
        'month',
        'number',
        'radio',
        'range',
        'reset',
        'search',
        'tel',
        'time',
        'url',
        'week',
      ]
    > &
      Schema.Attribute.DefaultTo<'text'>;
  };
}

export interface ItemsLeftNavbarItems extends Struct.ComponentSchema {
  collectionName: 'components_items_left_navbar_items';
  info: {
    displayName: 'Left_Navbar_Items';
    icon: 'bulletList';
  };
  attributes: {
    name: Schema.Attribute.String;
    URL: Schema.Attribute.String;
  };
}

export interface ItemsRayItems extends Struct.ComponentSchema {
  collectionName: 'components_items_ray_items';
  info: {
    description: '';
    displayName: 'Ray_Card_Items';
    icon: 'bulletList';
  };
  attributes: {
    item_1: Schema.Attribute.String;
    item_2: Schema.Attribute.String;
    item_3: Schema.Attribute.String;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    description: '';
    displayName: 'Button';
    icon: 'cursor';
  };
  attributes: {
    target: Schema.Attribute.Enumeration<
      ['_blank', '_self', '_parent', '_top']
    >;
    text: Schema.Attribute.String;
    URL: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      ['simple', 'outline', 'primary', 'muted']
    > &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_forms';
  info: {
    description: '';
    displayName: 'Form';
    icon: 'paperPlane';
  };
  attributes: {
    inputs: Schema.Attribute.Component<'items.input', true>;
  };
}

export interface SharedLaunches extends Struct.ComponentSchema {
  collectionName: 'components_shared_launches';
  info: {
    description: '';
    displayName: 'Launches';
    icon: 'rocket';
  };
  attributes: {
    description: Schema.Attribute.String;
    mission_number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    target: Schema.Attribute.Enumeration<
      ['_blank', '_self', '_parent', '_top']
    >;
    text: Schema.Attribute.String;
    URL: Schema.Attribute.String;
  };
}

export interface SharedPerks extends Struct.ComponentSchema {
  collectionName: 'components_shared_perks';
  info: {
    description: '';
    displayName: 'Perks';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface SharedSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_sections';
  info: {
    displayName: 'Section';
    icon: 'cursor';
  };
  attributes: {
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    users: Schema.Attribute.Component<'shared.user', true>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedSocialMediaIconLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_media_icon_links';
  info: {
    description: '';
    displayName: 'Social_Media_Icon_Links';
    icon: 'expand';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface SharedSteps extends Struct.ComponentSchema {
  collectionName: 'components_shared_steps';
  info: {
    description: '';
    displayName: 'Steps';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedUser extends Struct.ComponentSchema {
  collectionName: 'components_shared_users';
  info: {
    description: '';
    displayName: 'User';
    icon: 'user';
  };
  attributes: {
    firstname: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    job: Schema.Attribute.String;
    lastname: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'cards.globe-card': CardsGlobeCard;
      'cards.graph-card': CardsGraphCard;
      'cards.ray-card': CardsRayCard;
      'cards.social-media-card': CardsSocialMediaCard;
      'dynamic-zone.background-full': DynamicZoneBackgroundFull;
      'dynamic-zone.banner-page': DynamicZoneBannerPage;
      'dynamic-zone.bannerhome': DynamicZoneBannerhome;
      'dynamic-zone.block-category-single': DynamicZoneBlockCategorySingle;
      'dynamic-zone.block-commitment-card': DynamicZoneBlockCommitmentCard;
      'dynamic-zone.block-cta': DynamicZoneBlockCta;
      'dynamic-zone.blog': DynamicZoneBlog;
      'dynamic-zone.brands': DynamicZoneBrands;
      'dynamic-zone.cta': DynamicZoneCta;
      'dynamic-zone.details-real-estate-barometer': DynamicZoneDetailsRealEstateBarometer;
      'dynamic-zone.faq': DynamicZoneFaq;
      'dynamic-zone.features': DynamicZoneFeatures;
      'dynamic-zone.form-contact': DynamicZoneFormContact;
      'dynamic-zone.form-next-to-section': DynamicZoneFormNextToSection;
      'dynamic-zone.governance-structure': DynamicZoneGovernanceStructure;
      'dynamic-zone.governance-structure-content': DynamicZoneGovernanceStructureContent;
      'dynamic-zone.hero': DynamicZoneHero;
      'dynamic-zone.how-it-works': DynamicZoneHowItWorks;
      'dynamic-zone.image-address-social': DynamicZoneImageAddressSocial;
      'dynamic-zone.launches': DynamicZoneLaunches;
      'dynamic-zone.member-directory-block': DynamicZoneMemberDirectoryBlock;
      'dynamic-zone.member-profile': DynamicZoneMemberProfile;
      'dynamic-zone.news-innovation': DynamicZoneNewsInnovation;
      'dynamic-zone.our-founding-values': DynamicZoneOurFoundingValues;
      'dynamic-zone.our-missionsin-action': DynamicZoneOurMissionsinAction;
      'dynamic-zone.our-role': DynamicZoneOurRole;
      'dynamic-zone.our-services-box': DynamicZoneOurServicesBox;
      'dynamic-zone.pricing': DynamicZonePricing;
      'dynamic-zone.real-estate-barometer': DynamicZoneRealEstateBarometer;
      'dynamic-zone.related-articles': DynamicZoneRelatedArticles;
      'dynamic-zone.related-products': DynamicZoneRelatedProducts;
      'dynamic-zone.section-block': DynamicZoneSectionBlock;
      'dynamic-zone.section-block-commitment-card': DynamicZoneSectionBlockCommitmentCard;
      'dynamic-zone.testimonials': DynamicZoneTestimonials;
      'dynamic-zone.three-pillars-section': DynamicZoneThreePillarsSection;
      'dynamic-zone.why-join': DynamicZoneWhyJoin;
      'global.contactform': GlobalContactform;
      'global.footer': GlobalFooter;
      'global.navbar': GlobalNavbar;
      'global.social': GlobalSocial;
      'items.graph-card-top-items': ItemsGraphCardTopItems;
      'items.input': ItemsInput;
      'items.left-navbar-items': ItemsLeftNavbarItems;
      'items.ray-items': ItemsRayItems;
      'shared.button': SharedButton;
      'shared.form': SharedForm;
      'shared.launches': SharedLaunches;
      'shared.link': SharedLink;
      'shared.perks': SharedPerks;
      'shared.section': SharedSection;
      'shared.seo': SharedSeo;
      'shared.social-media-icon-links': SharedSocialMediaIconLinks;
      'shared.steps': SharedSteps;
      'shared.user': SharedUser;
    }
  }
}
