# Smith 标准形　`thm.smith-normal-form`　·　续页（第 3 页）
[在星图里打开](../#n=thm.smith-normal-form)　·　第 1 页 [nodes/thm.smith-normal-form.md](./thm.smith-normal-form.md)　·　上一页 [nodes/thm.smith-normal-form.2.md](./thm.smith-normal-form.2.md)

## 陈述（续）
设 $R$ 是主理想整环，$A \in M_{m \times n}(R)$。则存在可逆矩阵 $P \in \operatorname{GL}_{m}(R)$、$Q \in \operatorname{GL}_{n}(R)$，使

$P A Q = \operatorname{diag}(d_1, d_2, \ldots, d_r, 0, \ldots, 0),$

其中 $0\le r\le\min(m,n)$，$d_i\ne0$（$1\le i\le r$），且 $d_1 \mid d_2 \mid \cdots \mid d_r$。这些 $d_i$ 在相差单位的意义下由 $A$ 唯一确定，即 `def.invariant-factor` 中的不变因子与相抵变换的选择无关。

对 $1 \le k \le r$，在相差单位的意义下，$d_1 \cdots d_k$ 等于 $A$ 的全部 $k$ 阶子式的最大公因子（**行列式因子**），这给出唯一性的具体算法。$r=0$ 时非零不变因子的列表为空。对 $r<k\le\min(m,n)$，全部 $k$ 阶子式都为零。

> 续见 [nodes/thm.smith-normal-form.4.md](./thm.smith-normal-form.4.md)
