import { Error404 } from "@/components/ui/pixelated-not-found"

export default function NotFound() {
    return (
        <Error404
            postcardAlt="Worth-It Page Not Found"
            curvedTextTop="Worth-It"
            curvedTextBottom="Market Intelligence"
            heading="(404) The signal was lost in the noise."
            subtext="The page you are looking for has been de-listed or moved to a new exchange."
            backButtonLabel="Return to Home"
            backButtonHref="/"
        />
    )
}
