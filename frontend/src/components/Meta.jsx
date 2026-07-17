import { Helmet } from "react-helmet-async";

const Meta = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
    </Helmet>
  )
}

Meta.defaultProps = {
    title: "Welcome To NCShop",
    description: "We sell, we ship, we deliver",
    keywords: "Retail, Product, Shopping, E-commerce",
}


export default Meta