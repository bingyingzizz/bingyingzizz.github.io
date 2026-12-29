# 用选择函数递归构造链，以 Hartogs 序数限制链长
`imp.hartogs-zorn` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.hartogs` Hartogs 定理 + `thm.recursion-wellorder` 超限递归 → `lem.zorn` Zorn 引理

设偏序集 $(P,\preceq)$ 的每条链都有上界。取空链的上界可知 $P\ne\emptyset$。

**① 一个选择函数**：由 `ax.choice`，$\mathcal{P}(P) \setminus \{\emptyset \}$ 上有选择函数 $\varphi$，即 $\varphi (A) \in A$ 对每个非空 $A \subseteq P$ 成立。整段证明只挑这一次。

**② 链的严格上界**：对任意子集 $C\subseteq P$ 记

$$S(C) = \{ p \in P : \forall c \in C, p \succ  c \}$$

（约定 $S(\emptyset ) = P$。）注意「$C$ 有上界」与「$S(C) \ne \emptyset$」不是一回事：$S$ 要的是**严格**上界。

> 续见 proofs/imp.hartogs-zorn.2.md
