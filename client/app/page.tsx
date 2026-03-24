import Link from "next/link";

const Home = () => {
  return (
    <div className="">
      <h1 className="my-4 text-xl font-semibold">Welcome to the wild oasis</h1>
      <Link
        className="text-blue-500 text-sm font-semibold cursor-pointer hover:text-blue-600"
        href="/cabins"
      >
        Explore the cabins
      </Link>
    </div>
  );
};

export default Home;
