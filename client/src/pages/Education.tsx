import { BookOpen, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TopBanner from "@/components/TopBanner";
import BottomNav from "@/components/BottomNav";

const educationResources = [
  {
    category: "Understanding GDM",
    articles: [
      { title: "What is Gestational Diabetes?", url: "https://www.cdc.gov/diabetes/basics/gestational.html", description: "Learn about GDM, its causes, and how it affects pregnancy" },
      { title: "Risk Factors for GDM", url: "https://www.diabetes.org/diabetes/gestational-diabetes", description: "Understanding who is at risk and why" },
    ],
  },
  {
    category: "Management Tips",
    articles: [
      { title: "Blood Glucose Monitoring", url: "https://www.nhs.uk/conditions/gestational-diabetes/", description: "Best practices for tracking your blood sugar levels" },
      { title: "Managing GDM Through Diet", url: "https://www.mayoclinic.org/diseases-conditions/gestational-diabetes/diagnosis-treatment/drc-20355345", description: "Dietary strategies for healthy glucose levels" },
    ],
  },
  {
    category: "Meal Ideas",
    articles: [
      { title: "Healthy Meal Plans for GDM", url: "https://www.pregnancybirthbaby.org.au/gestational-diabetes", description: "Balanced meal suggestions and recipes" },
      { title: "Carb Counting Guide", url: "https://www.diabetes.org.uk/guide-to-diabetes/enjoy-food/carbohydrates-and-diabetes", description: "Understanding carbohydrates and portions" },
    ],
  },
  {
    category: "Exercise & Activity",
    articles: [
      { title: "Safe Exercise During Pregnancy", url: "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy", description: "Exercise guidelines for pregnant women with GDM" },
      { title: "Walking for Better Blood Sugar", url: "https://www.healthline.com/health/gestational-diabetes-exercise", description: "How physical activity helps manage GDM" },
    ],
  },
];

export default function Education() {
  return (
    <div className="min-h-screen bg-background pb-24 pt-44">
      <TopBanner />

      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Education</h1>
          <p className="text-sm text-text-muted">
            Learn more about gestational diabetes and how to manage it effectively
          </p>
        </div>

        <div className="space-y-6">
          {educationResources.map((section, idx) => (
            <div key={idx}>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-brand-purple" />
                <h2 className="text-lg font-semibold">{section.category}</h2>
              </div>
              <div className="space-y-3">
                {section.articles.map((article, articleIdx) => (
                  <Card
                    key={articleIdx}
                    className="p-4 rounded-2xl hover-elevate cursor-pointer"
                    onClick={() => window.open(article.url, '_blank')}
                    data-testid={`article-${section.category.toLowerCase().replace(/\s+/g, '-')}-${articleIdx}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">{article.title}</h3>
                        <p className="text-xs text-text-muted mb-2">{article.description}</p>
                        <Badge variant="secondary" className="text-xs">
                          {section.category}
                        </Badge>
                      </div>
                      <ExternalLink className="w-4 h-4 text-text-muted flex-shrink-0 mt-1" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Card className="p-6 rounded-2xl mt-6 bg-brand-purple/5 border-brand-purple/20">
          <p className="text-sm text-center text-text-muted">
            <strong className="text-foreground">Note:</strong> These resources are for educational purposes only. Always consult your healthcare provider for personalized medical advice.
          </p>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
