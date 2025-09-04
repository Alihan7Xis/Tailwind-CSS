import "../index.css";
import { PERSON } from "./constants";
import Button from "./UI/Button";

const Section = () => {
  return (
    <section className="flex justify-around p-4 ">
      {PERSON.map((person) => (
        <div
          key={person.id}
          className="bg-gray-700 text-white flex flex-col items-center gap-4 p-4 rounded-lg px-[170px]"
        >
          <img
            src={person.image}
            alt={person.name}
            className="w-32 h-32 object-cover rounded-full"
          />
          <h1 className="text-xl font-semibold">{person.name}</h1>
          <p className="text-sm text-gray-300">{person.email}</p>
          <Button/>
        </div>
      ))}
    </section>
  );
};
export default Section;
