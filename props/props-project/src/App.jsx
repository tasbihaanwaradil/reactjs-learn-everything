import Card from "./components/Card.jsx";
const App = () => {
  const jobs = [
    {
      id: 1,
      BrandLogo: "https://cdn.simpleicons.org/google",
      companyName: "Google",
      jobTitle: "Frontend Developer",
      tag1: "Full-time",
      tag2: "Junior Level",
      datePosted: "2 days ago",
      pay: "$85/hr",
      location: "Mountain View, USA",
    },
    {
      id: 2,
      BrandLogo: "https://cdn.simpleicons.org/amazon",
      companyName: "Amazon",
      jobTitle: "Backend Developer",
      tag1: "Part-time",
      tag2: "Mid Level",
      datePosted: "1 day ago",
      pay: "$75/hr",
      location: "Seattle, USA",
    },
    {
      id: 3,
      BrandLogo: "https://cdn.simpleicons.org/microsoft",
      companyName: "Microsoft",
      jobTitle: "Software Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      datePosted: "3 days ago",
      pay: "$90/hr",
      location: "Redmond, USA",
    },
    {
      id: 4,
      BrandLogo: "https://cdn.simpleicons.org/meta",
      companyName: "Meta",
      jobTitle: "React Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      datePosted: "5 days ago",
      pay: "$95/hr",
      location: "Menlo Park, USA",
    },
    {
      id: 5,
      BrandLogo: "https://cdn.simpleicons.org/apple",
      companyName: "Apple",
      jobTitle: "iOS Developer",
      tag1: "Full-time",
      tag2: "Senior Level",
      datePosted: "4 days ago",
      pay: "$110/hr",
      location: "California, USA",
    },
    {
      id: 6,
      BrandLogo: "https://cdn.simpleicons.org/netflix",
      companyName: "Netflix",
      jobTitle: "Full Stack Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      datePosted: "6 days ago",
      pay: "$120/hr",
      location: "Los Angeles, USA",
    },
    {
      id: 7,
      BrandLogo: "https://cdn.simpleicons.org/nvidia",
      companyName: "NVIDIA",
      jobTitle: "AI / Machine Learning Engineer",
      tag1: "Full-time",
      tag2: "Mid Level",
      datePosted: "2 days ago",
      pay: "$105/hr",
      location: "Santa Clara, USA",
    },
    {
      id: 8,
      BrandLogo: "https://cdn.simpleicons.org/adobe",
      companyName: "Adobe",
      jobTitle: "UI/UX Frontend Engineer",
      tag1: "Remote",
      tag2: "Junior Level",
      datePosted: "1 week ago",
      pay: "$80/hr",
      location: "Bangalore, India",
    },
    {
      id: 9,
      BrandLogo: "https://cdn.simpleicons.org/ibm",
      companyName: "IBM",
      jobTitle: "Cloud Software Engineer",
      tag1: "Full-time",
      tag2: "Mid Level",
      datePosted: "3 days ago",
      pay: "$70/hr",
      location: "Pune, India",
    },
    {
      id: 10,
      BrandLogo: "https://cdn.simpleicons.org/oracle",
      companyName: "Oracle",
      jobTitle: "Java Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      datePosted: "5 days ago",
      pay: "$95/hr",
      location: "Hyderabad, India",
    },
    {
      id: 11,
      BrandLogo: "https://cdn.simpleicons.org/salesforce",
      companyName: "Salesforce",
      jobTitle: "MERN Stack Developer",
      tag1: "Full-time",
      tag2: "Junior Level",
      datePosted: "2 days ago",
      pay: "$65/hr",
      location: "Remote, USA",
    },
    {
      id: 12,
      BrandLogo: "https://cdn.simpleicons.org/intel",
      companyName: "Intel",
      jobTitle: "Software Development Engineer",
      tag1: "Full-time",
      tag2: "Mid Level",
      datePosted: "4 days ago",
      pay: "$85/hr",
      location: "Bangalore, India",
    },
  ];

  return (
    <>
      <div className="parent">
        {jobs.map(function (elem, index) {
          return (
            <div key={index}>
              <Card
                company={elem.companyName}
                jobTitle={elem.jobTitle}
                datePost={elem.datePosted}
                brandLogo={elem.BrandLogo}
                tag1={elem.tag1}
                tag2={elem.tag2}
                pay={elem.pay}
                location={elem.location}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;
