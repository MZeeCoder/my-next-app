export default function UserProfile({ params }: any) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="mb-2">
                Profile Page
            </h1>
            <p className="text-4xl">profile page
                <span
                    className="p-2 ml-2 mt-2 rounded-2xl bg-orange-500 text-black"
                >
                    {params.id}
                </span>
            </p>
        </div>
    )
}