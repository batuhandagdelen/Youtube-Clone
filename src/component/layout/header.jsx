import { Link, useNavigate } from "react-router-dom";
import { MdMenu, MdMic, MdApps } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { IoIosVideocam } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { RiAccountCircleLine } from "react-icons/ri";
import { useSidebar } from "../../context/sidebar-context";
import { useSearchParams } from "react-router-dom";
const Header = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search_query");
  const { toggleSidebar } = useSidebar();

  // yönlendirme için useNavigate i kur

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    // sayfa yenilenmesini durdur
    e.preventDefault();

    const text = e.target[0].value.trim();

    if (text) {
      navigate(`/results?search_query=${text}`);
    }
  };

  return (
    <header className="flex justify-between gap-4 px-4 h-14">
      {/*  Sol taraf*/}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-grey rounded-full transition duration-200 "
        >
          <MdMenu className="text-xl md:text-2xl" />
        </button>
        <Link to="/" className="flex items-center gap-1">
          <img src="/youtube.png" alt="Youtube" className="w-8" />
          <span className="text-xl font-bold tracking-tight max-sm:hidden">
            Youtube
          </span>
        </Link>
      </div>

      {/* Orta kısım*/}
      <div className="flex-1 max-w-[728px} mx-4 flex justify-center items-center">
        <form
          className="flex w-full max-w-[640px] items-center"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-1">
            <input
              type="text"
              defaultValue={query}
              placeholder="Ara"
              className="w-full h-10 px-4 bg-[#121212] border border-grey rounded-l-full text-white placeholder:text-[#aaaaaa] focus:border-[#1c62b9] outline-none"
            />
            <button className="h-10 w-16 bg-[#222222] rounded-r-full border border-grey flex  justify-center items-center hover:bg-grey transition  ">
              <CiSearch className="text-xl text-white" />
            </button>
          </div>
          <button className="ml-2 p-2 bg-[#181818] hover:bg-grey transition rounded-full max-sm:hidden">
            <MdMic />
          </button>
        </form>
      </div>

      {/* sol taraf*/}
      <div className="flex items-center gap-2">
        <button className="icon max-sm:hidden">
          <IoIosVideocam className="text-xl" />
        </button>

        <button className="icon max-sm:hidden">
          <MdApps className="text-xl" />
        </button>

        <button className="icon relative">
          <FaBell className="text-xl" />

          <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full size-5 grid place-items-center font-bold">
            3
          </span>
        </button>

        <button className="icon">
          <RiAccountCircleLine className="text-2xl" />
        </button>
      </div>
    </header>
  );
};

export default Header;
