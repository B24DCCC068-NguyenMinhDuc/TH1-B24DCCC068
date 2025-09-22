import { useState } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i ) => i !== index));
  };

  return (
    <div>
      <h2>Bài 1</h2>
      <input
        type="text"
        value={task}
        onChange = {(e) => setTask(e.target.value)}
        placeholder="Nhập công việc..."
      />
      <button onClick={handleAdd}>Thêm</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t} <button onClick={() => handleDelete(i)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Bài 2
function ColorBox({ color }) {
  return (
    <div
      style={{
        width:"100px",
        height:"100px",
        backgroundColor: color,
        border: "1px solid black",
        marginTop: "10px"
      }}
      ></div>
  );
}

function ColorPicker() {
  const [color, setColor] = useState("");
  return (
    <div>
      <h2>Bài 2</h2>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("blue")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <ColorBox color={color} />
    </div>
  );
}

// Bài 3
function Cart() {
  const products = [
    { name: "Sách", price: 10000},
    { name: "Bút", price: 5000},
    { name: "Vở", price: 7000}
  ]
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2>Bài 3</h2>
      <h3>Sản phẩm</h3>
      {products.map((p, i) => (
        <div key={i}>
          {p.name} - {p.price}đ{" "}
          <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}

      <h3>Giỏ hàng</h3>
      <ul>
        {cart.map((item, i) => (
          <li key={i}>
            {item.name} - {item.price}đ
          </li>
        ))}
      </ul>
      <p><b>Tổng tiền:</b> {total}đ</p>
    </div>
  )
}

// Bài 4
function Post({ text }) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div style={{ border:"1px solid gray", padding:"10px", marginBottom:"10px"}}>
      <p>{text}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
      <button onClick={() => setDislikes(dislikes + 1)}>👎 {dislikes}</button>
    </div>
  );
}

function LikeDislikeApp() {
  const posts = [
    "Học ReactJS có khó không?",
    "Props và State là gì?",
    "Lập trình web có vui không?"
  ];

  return (
    <div>
      <h2>Bài 4</h2>
      {posts.map((p, i) => (
        <Post key={i} text={p} />
      ))}
    </div>
  );
}

// Bài 5
function QuizApp() {
  const questions = [
    {
      question: "ReactJS dùng để làm gì?",
      options: ["Mobile App", "Web UI", "Hệ điều hành", "Cơ sở dữ liệu"],
      answer: 1
    },
    {
      question: "Props trong React là gì?",
      options: ["Trạng thái", "Thuộc tính truyền vào", "API", "CSS"],
      answer: 1
    },
    {
      question: "State dùng để?",
      options: ["Quản lý dữ liệu thay đổi", "Định nghĩa component", "Kết nối backend", "Trang trí giao diện"],
      answer: 1
    }
  ];
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (i) => {
    if (answered) return;
    setAnswered(true);
    if (i === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const NextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div>
      <h2>Bài 5: Quiz App</h2>
      {showResult ? (
        <h3>Bạn trả lời đúng {score}/{questions.length} câu</h3>
      ) : (
        <div>
          <h3>{questions[current].question}</h3>
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              style={{ margin: "5px" }}
            >
              {opt}
            </button>
          ))}
          <br />
          {answered && <button onClick={NextQuestion}>Câu tiếp theo</button>}
        </div>
      )}
    </div>
  );
}


export default function App() {
  return (
    <div style={{ padding:"20px"}}>
      <TodoList />
      <hr />
      <ColorPicker />
      <hr />
      <Cart />
      <hr />
      <LikeDislikeApp />
      <hr />
      <QuizApp />
    </div>
  );
}