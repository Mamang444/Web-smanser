export default function Detail({ announcement }) {
    return (
        <div className="max-w-4xl mx-auto px-4 py-10">

            <h1 className="text-3xl font-bold mb-4">
                {announcement.title}
            </h1>

            <p className="text-sm text-gray-500 mb-6">
                {new Date(announcement.published_at).toLocaleDateString()}
            </p>

            {announcement.image && (
                <img
                    src={`/storage/${announcement.image}`}
                    className="w-full rounded-xl mb-6"
                />
            )}

            <div className="text-gray-700 leading-relaxed">
                {announcement.content}
            </div>

        </div>
    )
}