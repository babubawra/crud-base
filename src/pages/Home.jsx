import Users from "./admin/users";
function Home() {
    return (
         <div>
            <h1 className="text-3xl font-bold text-center mb-6">
                Welcome to Our Website
            </h1>
            <Users />
        </div>
    );
}
export default Home;