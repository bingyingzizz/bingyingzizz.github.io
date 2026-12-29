# 万有系数定理　`thm.universal-coefficients`
万有系数定理：系数扩张之后的同调
layer 31 · 定理 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=thm.universal-coefficients)　·　[节点索引](../index.md)

设 $R$ 是**主理想整环**，$C_{\bullet}$ 是**每项自由**的链复形，$A$ 是 $R$-模。则对每个 $n$ 存在自然短正合列

$$0 \to H_{n}(C)\otimes_{R} A \to H_{n}\bigl(C\otimes_{R} A\bigr) \to \operatorname{Tor}_{1}^{R}\bigl(H_{n-1}(C),\ A\bigr) \to 0 .$$

它**分裂**（但分裂映射一般不自然：它依赖「选一条分裂」）。

于是 $H_{n}(C\otimes_{R} A)$ 由 $H_{n}(C)\otimes A$ 与一个挠项决定 —— 后者只依赖**低一次**的同调。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.universal-coefficients.2.md)

refs: Rotman, An Introduction to Homological Algebra (2nd ed.), 万有系数定理（Universal Coefficient Theorem）的部分；Weibel, An Introduction to Homological Algebra, Ch. 3 §3.6

> 说明见 `notes/thm.universal-coefficients.md`

引用：`thm.universal-coefficients`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
