import { type LinkProps, Link as MuiLink } from "@mui/material";
import { Link } from "react-router-dom";

interface Props extends LinkProps {
    href: string
}

const AppLink = ({ href, ...props }: Props) => {
  return (
    <MuiLink component={Link} to={href} {...props}>
    </MuiLink>
  )
}

export default AppLink