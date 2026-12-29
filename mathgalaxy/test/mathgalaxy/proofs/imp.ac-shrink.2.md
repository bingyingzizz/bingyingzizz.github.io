# 按良序逐项收缩，在极限步用点有限性
`imp.ac-shrink` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.recursion-wellorder` 超限递归 + `thm.ordinal-induction` 序数上的超限归纳 + `prop.normal-shrink` 正规空间的邻域收缩判据 + `def.point-finite-family` 点有限族 + `def.locally-finite-family` 局部有限族 → `lem.shrink` 收缩引理

这是闭集。由 $\mathcal W_i$ 覆盖，$A_i\subseteq U_i$。由 `prop.normal-shrink` 可取开集 $V_i$ 使 $A_i\subseteq V_i\subseteq\overline{V_i}\subseteq U_i$。于是 $\mathcal W_{i+1}$ 仍覆盖。

设 $\lambda\le\kappa$ 为非零极限序数。如果 $x$ 不在任何 $k\ge\lambda$ 的 $U_k$ 中，点有限性保证原覆盖中含 $x$ 的指标构成非空有限集，其最大元 $j$ 满足 $j<\lambda$。由 $\mathcal W_{j+1}$ 覆盖，且更晚的原开集均不含 $x$，必有某个 $i\le j$ 使 $x\in V_i$。这证明极限步的覆盖性。

> 续见 proofs/imp.ac-shrink.3.md
