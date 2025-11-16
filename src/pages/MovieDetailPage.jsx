import { useParams } from "react-router-dom";
export default function MovieDetailPage() {
    const { id } = useParams();

    return
    <div className="container py-4">
        <h1>Movie Detail {id} </h1>
    </div>
}