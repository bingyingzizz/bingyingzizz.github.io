# 比较各次系数
`imp.formal-series-laws` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `thm.induction` 归纳原理与递推定义 → `prop.formal-series-laws` 形式幂级数的运算

**乘法逆元。** 比较 $FG=1$ 的常数项得 $a_0b_0=1$。反之，若 $a_0$ 可逆，取 $b_0=a_0^{-1}$，依次令
$$b_n=-a_0^{-1}\sum_{j=1}^na_jb_{n-j}\qquad(n\ge1).$$
右边只用到已知的系数。卷积中第 $n$ 次项的系数便是 $a_0b_n+\sum_{j=1}^na_jb_{n-j}=0$，故 $FG=1$。

**复合。** 若 $b_0=0$，$G^n$ 中每个非零单项式的次数至少为 $n$。所以求 $F(G)$ 的 $d$ 次项只需相加 $n\le d$ 的项，无须假定级数收敛。

**求导。** 对 $m\ge1$，乘积求导等式左端 $x^{m-1}$ 的系数为 $\sum_{i+j=m}m a_i b_j$。右端相应系数为 $\sum_{i+j=m}(i+j)a_i b_j$，两者相等。由乘积法则归纳得 $D(G^n)=nG^{n-1}DG$。求 $D(F(G))$ 的 $d$ 次项只需对 $n\le d+1$ 的项运用这个等式，合并即得链式法则。
