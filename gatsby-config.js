module.exports = {
  siteMetadata: {
    title: `hidanielle`,
    description: `Front end developer and web accessibility advocate based out of Toronto, Canada`,
    author: `@hidanielle`,
  },
  plugins: [
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `gatsby-starter-default`,
        short_name: `starter`,
        start_url: `/`,
        background_color: `#000000`,
        theme_color: `#000000`,
        display: `minimal-ui`,
        icon: `src/images/favicon-32x32.png`, // This path is relative to the root of the site.
      },
    },
    `gatsby-transformer-remark`,
    {
      resolve: `gatsby-source-contentful`,
      options: {
        spaceId: `8nwhgtd28v4b`,
        accessToken: `-q-JRgCtkwoSowmSvPu31-5iZtMyqUmTIp0QlpDabyY`,
      },
    },
  ],
}
