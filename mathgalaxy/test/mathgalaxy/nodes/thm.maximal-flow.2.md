# 极大流定理　`thm.maximal-flow`　·　续页（第 2 页）
[在星图里打开](../#n=thm.maximal-flow)　·　第 1 页 [nodes/thm.maximal-flow.md](./thm.maximal-flow.md)

## 陈述（续）
设 $X$ 是无边光滑流形 $M$ 上的光滑向量场。$X$ 有唯一的**极大流** $\varphi:\mathcal W\to M$（见 `def.maximal-flow`），其定义域 $\mathcal{W} \subseteq \mathbb{R}\times M$ 是开集。记 $J_q=\{t:(t,q)\in\mathcal W\}$，$M_t=\{q:(t,q)\in\mathcal W\}$，则

**极大流的群性质**：若 $t\in J_q$，则 $J_{\varphi_t(q)}=\{s:s+t\in J_q\}$，并且对其中的 $s$ 有 $\varphi_s(\varphi_t(q))=\varphi_{s+t}(q)$。因此 $M_t$ 是开集，$\varphi_t:M_t\to M_{-t}$ 是微分同胚，逆映射为 $\varphi_{-t}$。

> 续见 [nodes/thm.maximal-flow.3.md](./thm.maximal-flow.3.md)
