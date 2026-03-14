import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
} from "../features/product/productSlice.js";
import alertMsg from "../helpers/alertMsg.js";
import axiosInstance from "../api/axiosInstance.js";

const Home = () => {
  const { products, loading } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const titleRef = useRef(null);
  const priceRef = useRef(null);
  const imgRef = useRef(null);

  async function handleAdd(e) {
    const title = titleRef.current.value;
    const price = priceRef.current.value;
    const image = imgRef.current.files[0];
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("image", image);

    const { payload } = await dispatch(createProduct(formData));
    alertMsg(payload);
    // dispatch(fetchProducts())
  }

  async function handleDelete(id) {
    const { payload } = await dispatch(deleteProduct(id));
    alertMsg(payload);
  }

  async function handleBuy(id, price) {
    const {
      data: { data: key },
    } = await axiosInstance.get("/order/getkey");
    const {
      data: { data },
    } = await axiosInstance.post("/order/create", { id, price });
    //  console.log(data)
    const options = {
      key, // Enter the Key ID generated from the Dashboard
      amount: data.amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: data.currency,
      name: "Vikram Dingre",
      description: "Vikram's first test transaction.",
      image: "https://example.com/your_logo",
      order_id: data.id, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      callback_url: "http://localhost:4000/order/verify",
      prefill: {
        name: "Vikram Dingre",
        email: "vikram@gmail.com",
        contact: "1234567890",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    const razor = await new Razorpay(options);
    console.log(razor)
    razor.open();
  }

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <>
      <div className="w-[100vw] flex flex-col items-center h-[100vh] border">
        <div className="flex flex-col items-start w-[60vw] justify-center border rounded-lg relative border-gray-300 bg-gray-50 p-6 m-5">
          <p className="font-bold tracking-tight">Create Product</p>
          <div>
            <input
              type="text"
              ref={titleRef}
              className="bg-gray-300 w-[100%] p-2 rounded-md my-2"
              placeholder="Title"
            />
            <input
              type="number"
              ref={priceRef}
              className="bg-gray-300 p-2 rounded-md"
              placeholder="Price"
            />
            <input
              type="file"
              ref={imgRef}
              className="bg-none bg-gray-300 p-2 rounded-md m-2 outline-none text-sm"
              placeholder="Image"
            />
            <button
              onClick={handleAdd}
              className="text-md px-7 cursor-pointer font-bold text-sm py-2.5 bg-orange-300 rounded-md"
            >
              Add
            </button>
          </div>
        </div>
        <div className="w-[60vw] border rounded-md bg-gray-50 p-4">
          <h1 className="font-bold">Products</h1>
          {loading ? (
            <h1>Loading...</h1>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {products && products.length > 0
                ? products.map((item) => {
                    return (
                      <div
                        key={item?._id}
                        className="flex flex-col items-start justify-center shadow-md rounded-md px-4 py-6 gap-2 relative"
                      >
                        <button
                          className="absolute top-[24px] right-[15px] rounded-md
                            bg-red-300 p-1 "
                          onClick={(e) => handleDelete(item?._id)}
                        >
                          ❌
                        </button>
                        <img
                          src={item.image}
                          alt="image"
                          className="rounded-md h-full aspect-2/1 w-full"
                        />
                        <p className="text-md font-bold">{item.title}</p>
                        <div className="flex w-full items-center justify-between px-1">
                          <p className="text-[15px] font-bold text-gray-500">
                            ₹{item.price}
                          </p>
                          <button
                            className="bg-black text-white rounded-md text-[14px] px-3 font-bold py-1"
                            onClick={(e) => {
                              handleBuy(item._id, item.price);
                            }}
                          >
                            Buy
                          </button>
                        </div>
                      </div>
                    );
                  })
                : "No Products Found."}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
