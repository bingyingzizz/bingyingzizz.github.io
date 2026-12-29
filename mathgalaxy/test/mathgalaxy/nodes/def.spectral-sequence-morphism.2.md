# 谱序列的态射　`def.spectral-sequence-morphism`　·　续页（第 2 页）
[在星图里打开](../#n=def.spectral-sequence-morphism)　·　第 1 页 [nodes/def.spectral-sequence-morphism.md](./def.spectral-sequence-morphism.md)

## 陈述（续）
设 $E,E'$ 是同一阿贝尔范畴中的两条上同调型谱序列，都从第 $r_0$ 页开始。**谱序列的态射** $f:E\to E'$ 是各页的一族态射
$$f_r^{p,q}:E_r^{p,q}\longrightarrow E_r^{\prime\,p,q}\qquad(r\ge r_0),$$
满足以下条件：

1. 每一页上 $f_rd_r=d'_rf_r$；
2. 在两边逐页指定的同构下，$f_{r+1}$ 是 $f_r$ 在 $d_r$ 的上同调上诱导的态射。

因此 $f$ 由 $f_{r_0}$ 唯一决定。若两边在 $(p,q)$ 处都有稳定值，充分大的 $r$ 处的 $f_r^{p,q}$ 给出同一个态射 $f_\infty^{p,q}:E_\infty^{p,q}\to E_\infty^{\prime\,p,q}$。
若 $E$、$E'$ 分别收敛到过滤对象 $H^n$、$H^{\prime n}$，**收敛谱序列的态射**还包括一族保持过滤的态射 $h^n:H^n\to H^{\prime n}$，并要求在收敛所给的同构下
$$\operatorname{Gr}^ph^{p+q}=f_\infty^{p,q}.$$

> 续见 [nodes/def.spectral-sequence-morphism.3.md](./def.spectral-sequence-morphism.3.md)
