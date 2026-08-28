import { useState } from "preact/hooks";
import "../styles/posts.css";

const Posts = ({ posts }) => {
  const perPageNum = 5;
  const years = [
    ...new Set(posts.map((post) => post.data.date.getFullYear())),
  ].sort((a, b) => b - a);

  const [filtered, setFiltered] = useState(posts);
  const [active, setActive] = useState("all");
  const [page, setPage] = useState(1);

  const filterByYear = (year) => {
    if (year === "all") {
      setFiltered(posts);
    } else {
      const filteredPosts = posts.filter(
        (p) => p.data.date.getFullYear() === year,
      );
      setFiltered(filteredPosts);
    }
    setPage(1);
    setActive(year);
  };

  return (
    <div class="posts-main">
      <div class="filter">
        <Filter
          conds={years}
          filter={filterByYear}
          active={active}
          className="filter-year"
        />
      </div>

      <div class="post-cards">
        <p id="post-counter">{filtered.length}篇文章</p>

        {filtered
          .slice((page - 1) * perPageNum, (page - 1) * perPageNum + perPageNum)
          .map((post) => (
            <Post key={post.id} post={post} />
          ))}
      </div>
      <div class="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          ←上一页
        </button>
        <div class="pages">
          {Math.ceil(filtered.length / perPageNum) <= 10 ? (
            Array.from(
              { length: Math.ceil(filtered.length / perPageNum) },
              (_, i) => (
                <button
                  style={{
                    textDecoration: i + 1 === page ? "underline" : "none",
                    fontWeight: i + 1 === page ? "bold" : "normal",
                  }}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ),
            )
          ) : (
            <span>{page}/Math.ceil(filtered.length / perPageNum)</span>
          )}
        </div>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === Math.ceil(filtered.length / perPageNum)}
        >
          下一页→
        </button>
      </div>
    </div>
  );
};

const Post = ({ post }) => (
  <>
    <div id="post-card">
      <time id="post-date">{post.data.date.toLocaleDateString("zh-CN")}</time>

      <div id="post-main">
        <h3 id="post-title">
          <a href={`/posts/${post.data.title}`}>{post.data.title}</a>
        </h3>
        <p id="post-desc">—— {post.data.description}</p>
        <div id="post-info-bar">
          <span id="post-tags">
            {post.data.tags.slice(0, 3).map((tag) => (
              <a key={tag} href={`/tags/${tag}`}>
                {tag}
              </a>
            ))}
          </span>
        </div>
      </div>
    </div>
  </>
);

const Filter = ({ conds, filter, active, className }) => (
  <div class={className}>
    <button
      class={active === "all" ? "active" : ""}
      onClick={() => filter("all")}
    >
      全部
    </button>
    {conds.map((cond) => (
      <button
        key={cond}
        class={active === cond ? "active" : ""}
        onClick={() => filter(cond)}
      >
        {cond}
      </button>
    ))}
  </div>
);
export default Posts;
