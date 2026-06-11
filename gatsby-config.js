/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `VeltroMux`,
    description: `Delivering innovative, scalable, and secure technology solutions for the modern digital enterprise.`,
    author: `VeltroMux`,
    siteUrl: `https://veltromux.com`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `VeltroMux`,
        short_name: `VeltroMux`,
        start_url: `/`,
        background_color: `#080810`,
        theme_color: `#3b82f6`,
        display: `minimal-ui`,
        icon: `src/images/logo.png`,
      },
    },
  ],
}
