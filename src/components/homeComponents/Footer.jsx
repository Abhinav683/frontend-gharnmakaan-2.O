import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Divider,
  Link,
  IconButton,
  TextField,
  Button,
} from "@mui/material";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

import {
  MdOutlineRealEstateAgent,
  MdLocationOn,
  MdEmail,
  MdPhone,
  MdArrowOutward,
} from "react-icons/md";

const footerSections = [
  {
    title: "Explore Properties",
    links: [
      "Buy Properties",
      "Rent Properties",
      "PG & Co-living",
      "Commercial Properties",
      "New Projects",
      "Luxury Properties",
    ],
  },
  {
    title: "Popular Locations",
    links: [
      "Properties in Delhi",
      "Properties in Mumbai",
      "Properties in Bangalore",
      "Properties in Gurgaon",
      "Properties in Noida",
      "Properties in Hyderabad",
    ],
  },
  {
    title: "For Property Owners",
    links: [
      "Post Your Property",
      "Owner Dashboard",
      "Property Management",
      "Rental Services",
      "Advertise With Us",
      "Seller Resources",
    ],
  },
  {
    title: "Company",
    links: [
      "About Us",
      "Contact Us",
      "Careers",
      "Our Services",
      "Privacy Policy",
      "Terms & Conditions",
    ],
  },
];

const socialLinks = [
  { icon: <FaFacebookF size={14} />, label: "Facebook", href: "#" },
  { icon: <FaInstagram size={15} />, label: "Instagram", href: "#" },
  { icon: <FaLinkedinIn size={15} />, label: "LinkedIn", href: "#" },
  { icon: <FaYoutube size={16} />, label: "YouTube", href: "#" },
  { icon: <FaXTwitter size={14} />, label: "X", href: "#" },
];

const contactDetails = [
  { icon: <MdLocationOn size={18} />, text: "New Delhi, India" },
  { icon: <MdPhone size={17} />, text: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: <MdEmail size={17} />, text: "support@estatehub.com", href: "mailto:support@estatehub.com" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "var(--bg)",
        color: "var(--text-h)",
        borderTop: "1px solid var(--border)",
        mt: 10,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Main Footer */}
      <Container maxWidth="xl" sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 5, md: 6 } }}>
        <Grid container spacing={{ xs: 5, md: 4 }}>
          {/* Brand Section */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={3}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2.5,
                    bgcolor: "var(--accent)",
                    color: "var(--white, #fff)",
                    boxShadow: "0 8px 20px -6px color-mix(in srgb, var(--accent) 55%, transparent)",
                  }}
                >
                  <MdOutlineRealEstateAgent size={25} />
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "var(--text-h)",
                  }}
                >
                  New
                  <Box component="span" sx={{ color: "var(--accent)" }}>
                    website
                  </Box>
                </Typography>
              </Stack>

              <Typography
                variant="body2"
                sx={{
                  maxWidth: 340,
                  lineHeight: 1.75,
                  textAlign: "start",
                  color: "var(--text)",
                }}
              >
                Find your perfect place to call home. Explore verified
                properties, connect with trusted agents, and make smarter real
                estate decisions.
              </Typography>

              {/* Contact Details */}
              <Stack spacing={1.4}>
                {contactDetails.map((item) => (
                  <Stack
                    key={item.text}
                    direction="row"
                    spacing={1.25}
                    alignItems="center"
                    component={item.href ? Link : "div"}
                    href={item.href}
                    underline="none"
                    sx={{
                      width: "fit-content",
                      color: "var(--text)",
                      transition: "color 0.2s ease",

                      "& .contact-icon": {
                        color: "var(--accent)",
                        display: "flex",
                        p: 0.75,
                        borderRadius: 1.5,
                        bgcolor: "color-mix(in srgb, var(--accent) 10%, transparent)",
                      },
                      ...(item.href && {
                        "&:hover": { color: "var(--text-h)" },
                      }),
                    }}
                  >
                    <Box className="contact-icon">{item.icon}</Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: 13.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              {/* Social Media */}
              <Stack direction="row" spacing={1} pt={0.5}>
                {socialLinks.map((social) => (
                  <IconButton
                    key={social.label}
                    component="a"
                    href={social.href}
                    aria-label={social.label}
                    sx={{
                      width: 38,
                      height: 38,
                      border: "1px solid var(--border)",
                      borderRadius: 2,
                      color: "var(--text-h)",
                      bgcolor: "var(--social-bg, transparent)",
                      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        bgcolor: "var(--accent)",
                        color: "var(--white, #fff)",
                        borderColor: "var(--accent)",
                        transform: "translateY(-2px)",
                        boxShadow:
                          "0 6px 14px -4px color-mix(in srgb, var(--accent) 45%, transparent)",
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Footer Navigation */}
          {footerSections.map((section) => (
            <Grid key={section.title} size={{ xs: 6, sm: 3, lg: 2 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  mb: 2.5,
                  fontWeight: 700,
                  textAlign: "start",
                  fontSize: 14,
                  letterSpacing: "0.01em",
                  color: "var(--text-h)",
                }}
              >
                {section.title}
              </Typography>

              <Stack spacing={1.5}>
                {section.links.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    underline="none"
                    sx={{
                      fontSize: 13.5,
                      width: "fit-content",
                      color: "var(--text)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.5,
                      transition: "color 0.2s ease, transform 0.2s ease",

                      "& .link-arrow": {
                        opacity: 0,
                        transform: "translate(-4px, 2px)",
                        transition: "opacity 0.2s ease, transform 0.2s ease",
                      },

                      "&:hover": {
                        color: "var(--accent)",
                        transform: "translateX(2px)",

                        "& .link-arrow": {
                          opacity: 1,
                          transform: "translate(0, 0)",
                        },
                      },
                    }}
                  >
                    {link}
                    <MdArrowOutward className="link-arrow" size={14} />
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        {/* Newsletter Card */}
        {/* <Box
          sx={{
            mt: { xs: 6, md: 8 },
            p: { xs: 3, md: 4.5 },
            borderRadius: 4,
            bgcolor: "var(--bg-secondary, color-mix(in srgb, var(--text) 4%, var(--bg)))",
            border: "1px solid var(--border)",
            backgroundImage:
              "radial-gradient(circle at 100% 0%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 55%)",
          }}
        >
          <Grid container  alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  textAlign:"start",
                  color: "var(--text-h)",
                }}
              >
                Stay updated with the property market
              </Typography>

              <Typography
                variant="body2"
                sx={{ mt: 0.75, color: "var(--text)", maxWidth: 420,textAlign:"start" }}
              >
                Get the latest property listings, market insights, and exclusive
                real estate updates straight to your inbox.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                component="form"
                onSubmit={(e) => e.preventDefault()}
                direction={{ xs: "column", sm: "row" }}
                spacing={1.25}
              >
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter your email address"
                  type="email"
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 44,
                      bgcolor: "var(--bg)",
                      borderRadius: 2.5,
                      fontSize: 14,
                      color: "var(--text-h)",
                      "& fieldset": {
                        borderColor: "var(--border)",
                        transition: "border-color 0.2s ease",
                      },
                      "&:hover fieldset": {
                        borderColor: "var(--accent)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "var(--accent)",
                        borderWidth: 1.5,
                      },
                    },
                    "& input::placeholder": {
                      color: "var(--text)",
                      opacity: 0.75,
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  disableElevation
                  sx={{
                    height: 44,
                    px: 3.5,
                    borderRadius: 2.5,
                    whiteSpace: "nowrap",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 14,
                    bgcolor: "var(--accent)",
                    color: "var(--white, #fff)",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "var(--accent-hover, var(--accent))",
                      filter: "brightness(0.92)",
                    },
                  }}
                >
                  Subscribe
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box> */}
      </Container>

      <Divider sx={{ borderColor: "var(--border)" }} />

      {/* Bottom Footer */}
      <Container maxWidth="full ">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            spacing: 2,
            py: 1.5
          }}

        >
          <Typography variant="body2" sx={{ fontSize: 13, color: "var(--text)" }}>
            © {new Date().getFullYear()} EstateHub. All rights reserved.
          </Typography>

          <Stack
            direction="row"
            flexWrap="wrap"
            justifyContent="center"
            sx={{ gap: { xs: 2, sm: 3 } }}
          >
            {["Privacy", "Terms", "Sitemap", "Help Center"].map((item) => (
              <Link
                key={item}
                href="#"
                underline="none"
                sx={{
                  fontSize: 13,
                  color: "var(--text)",
                  transition: "color 0.2s ease",
                  "&:hover": {
                    color: "var(--accent)",
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
} 