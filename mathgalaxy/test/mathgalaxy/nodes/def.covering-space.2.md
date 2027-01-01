# 覆叠空间　`def.covering-space`　·　续页（第 2 页）
[在星图里打开](../#n=def.covering-space)　·　第 1 页 [nodes/def.covering-space.md](./def.covering-space.md)

## 陈述（续）
设 $p : E \to B$ 连续且满。开集 $U \subseteq B$ 叫**均匀覆叠的**（evenly covered），如果 $p^{-1}(U)$ 是 $E$ 中一族两两不交开集 $\{V_{j}\}_{j \in J}$ 的并，且对每个 $j$ 都有

$$p\big|_{V_{j}} : V_{j} \longrightarrow U$$

是同胚。若 $B$ 的每个点都有一个均匀覆叠的邻域，则称 $p$ 是**覆叠映射**，$E$ 是 $B$ 的**覆叠空间**，$B$ 叫**底空间**。

**构造性例子**：
- $p(t) = e^{2\pi i t}$，$p : \mathbb{R} \to S^{1}$。取圆周上不等于整个圆周的开弧 $U$，$p^{-1}(U)$ 是可数无穷多个互不相交的开区间之并，它们相差整数平移；
- 对正整数 $n$，$p(z) = z^{n}$，$p : S^{1} \to S^{1}$。上述 $U$ 的原像是 $n$ 段互不相交的开弧。
点 $b\in B$ 的**纤维**是 $p^{-1}(b)$。若 $B$ 非空且连通，则各纤维的基数相同，见 `prop.covering-sheets`。这个基数叫覆叠的**层数**。

> 续见 [nodes/def.covering-space.3.md](./def.covering-space.3.md)
