# 平方根的层挠集　`ex.etale-root-torsor`
局部有平方根，全局未必有
layer 25 · 例 · 层上同调 · 同调代数+抽象代数
[在星图里打开](../#n=ex.etale-root-torsor)　·　[节点索引](../index.md)

在 $X=\operatorname{Spec}\mathbb R$ 的小平展景上，记 $A_U=\Gamma(U,\mathcal O_U)$ 为正则函数环。令
$$G(U)=\{g\in A_U:g^2=1\},\qquad P(U)=\{x\in A_U:x^2=-1\}.$$
限制由函数拉回给出。则 $P$ 是乘法群层 $G$ 的右层挠集，但没有整体截面，即 $P(X)=\emptyset$。

## 为什么成立（入边，证明在 proofs/）
- [`prop.etale-sheaf-examples`](../nodes/prop.etale-sheaf-examples.md) 平展层的例子 + [`prop.spec-contravariant`](../nodes/prop.spec-contravariant.md) 仿射谱的反变性 + [`def.sheaf-torsor`](../nodes/def.sheaf-torsor.md) 层挠集：在复数覆盖上选根，再比较任意两个根　[proofs/imp.etale-root-torsor.md](../proofs/imp.etale-root-torsor.md)

- …另有入边，续页见 [第 2 页](./ex.etale-root-torsor.2.md)

refs: The Stacks Project, §21.4 (Tag 03AG), Lemma 59.28.1 (Tag 03PK)，取实数域和二次幂。

引用：`ex.etale-root-torsor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
