import NavigationInfografis from "../components/NavigationInfografis";
const secondLayout = ({ children }) => {
    return (
        <div className="sm:mt-20 mt-24 md:mt-30 px-3 md:w-full mx-auto md:px-0">
            <NavigationInfografis />
            <main>
                {children}
            </main>
        </div>
    )
}
export default secondLayout;