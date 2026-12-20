import Card from '../ui/card';

export default function BackgroundCard() {
  return (
    <Card className="h-full" title="My Background">
      <p className="text-sm text-secondary-foreground leading-relaxed">
        Originally from Macedonia, now based in Switzerland — I work as a
        service technician for Hi-Fi audio equipment at Dynavox Electronics
        while pursuing full-stack development.
      </p>
      <p className="text-sm text-secondary-foreground leading-relaxed">
        In 2025 I completed a 1-year JavaScript Web Application Developer
        Academy and followed up with courses in Transact-SQL, Excel BI,
        Power Query & DAX, and PL-300 Power BI — combining engineering
        precision with modern data skills.
      </p>
      <p className="text-sm text-secondary-foreground leading-relaxed">
        Driven by curiosity and a passion for turning complex problems into
        clean, impactful digital experiences.
      </p>
    </Card>
  );
}
