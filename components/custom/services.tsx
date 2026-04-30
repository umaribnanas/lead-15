import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ServicesSection() {
    return (
        <section id="services" className="my-16 grid grid-cols-1 md:grid-cols-3 mx-auto gap-4">
        {/* Amazon card */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Amazon Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We do Amazon AWS management services</p>
          </CardContent>
        </Card>
        {/* Amazon card */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Shopify Storefront</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We do Shopify storefront development</p>
          </CardContent>
        </Card>
        {/* Amazon card */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Wordpress Development</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We do Wordpress development</p>
          </CardContent>
        </Card>
      </section>
    )
}