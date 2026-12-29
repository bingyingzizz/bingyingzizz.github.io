# Jacobi 符号的乘性、互反律与补充公式
`imp.jacobi-laws-proof` · 推出 · strong 边 · 根 `../`

`def.jacobi-symbol` Jacobi 符号 + `thm.fundamental-arithmetic` 算术基本定理 + `thm.quadratic-reciprocity` 二次互反律 + `prop.legendre-multiplicativity` Legendre 符号的完全积性 → `thm.jacobi-laws` Jacobi 符号的计算法则

**乘性。** 由 `prop.legendre-multiplicativity`，对每个 $q_j$ 都有 $\left(\frac{ab}{q_j}\right)=\left(\frac{a}{q_j}\right)\left(\frac{b}{q_j}\right)$，即使 $q_j$ 整除某个因子也成立。将这些等式相乘，按 Jacobi 符号的定义得到分子的乘法公式。把 $m,n$ 的素因子列表拼接起来即得分母的乘法公式，允许两表有公共素因子。

> 续见 proofs/imp.jacobi-laws-proof.3.md
