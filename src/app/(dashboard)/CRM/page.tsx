'use client';
import AnnouncementCard from "@/examples/Cards/AnnouncementCard";

const Page = () => {
    return (
        <AnnouncementCard
        by={{
            image: "https://bit.ly/3HphSy4",
            name: "lucas prila",
            date: "2h ago"
          }}
          badge={{ color: "info", label: "recommendation" }}
          title="I need a Ruby developer for my new website."
          description="The website was initially built in PHP, I need a professional ruby programmer to shift it."
          value={{ type: "$", amount: "3,000", method: "month" }}
          action={{ type: "internal", route: "/jobs", label: "apply" }}
        />
    );
}
export default Page;