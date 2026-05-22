// Single image detail view (wraps the ImageDetailView component).

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { imageAPI } from "../../api/image.api";
import ImageDetailView from "../../components/user/ImageDetailView";
import Loader from "../../components/common/Loader";

const ImageDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    imageAPI
      .getById(id)
      .then((res) => active && setImage(res.data.data.image))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async (imageId) => {
    await imageAPI.delete(imageId);
    navigate("/gallery", { replace: true });
  };

  if (loading) return <Loader fullScreen label="Loading image..." />;
  if (!image) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-[var(--color-text-muted)]">Image not found.</p>
      </div>
    );
  }

  return <ImageDetailView image={image} onDelete={handleDelete} />;
};

export default ImageDetailPage;
