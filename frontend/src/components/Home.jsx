import Notes from "./Notes";
import AddNote from "./AddNote";

const Home = () => {
  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8 bg-gray-900 text-gray-100">
      <AddNote />
      <div className="w-full max-w-6xl">
        <h2 className="text-2xl font-semibold text-gray-200 mb-6">
          Your Notes
        </h2>
        <Notes />
      </div>
    </div>
  );
};

export default Home;
