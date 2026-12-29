# 实数系 ℝ　`def.real`　·　续页（第 3 页）
[在星图里打开](../#n=def.real)　·　第 1 页 [nodes/def.real.md](./def.real.md)　·　上一页 [nodes/def.real.2.md](./def.real.2.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $\mathcal{C}$ be the set of all **rational Cauchy sequences**, and write $x\sim y$ if the difference is a **null sequence**; see `def.cauchy-null`. By `prop.rational-cauchy-classes`, this is an equivalence relation. Set

$$\mathbb{R} := \mathcal{C} / \sim$$

Its elements are equivalence classes $[x_n]$. Define the operations **termwise** and the order in terms of representatives:

$$[x_n] + [y_n] := [x_n + y_n], \qquad [x_n] \cdot [y_n] := [x_n y_n]$$

$${}[x_n] > 0 :\iff \exists q \in \mathbb{Q},\ q > 0,\ \exists N,\ \forall n \ge N : x_n \ge q$$

> 续见 [nodes/def.real.4.md](./def.real.4.md)
