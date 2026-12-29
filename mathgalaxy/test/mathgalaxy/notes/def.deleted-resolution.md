# 删除消解　`def.deleted-resolution`　·　说明
根 `../`

导出函子作用于删除消解，而不是含被消解对象的正合列。例如 $P_\bullet$ 是含幺环 $R$ 上左模 $M$ 的投射消解时，对左模 $N$ 有
$$\operatorname{Ext}^{n}_R(M,N)\cong H^n(\operatorname{Hom}_R(P_\bullet,N)).$$
若改取该环上的右模 $M$ 的投射消解 $P_\bullet$，对左模 $A$ 有
$$\operatorname{Tor}^R_n(M,A)\cong H_n(P_\bullet\otimes_RA).$$
参见 `thm.ext-balanced` 与 `prop.tor-balanced`。这里两式都取 $n\ge0$；同侧模计算扩展群，异侧模计算挠积。零次分别为普通 Hom 与张量积，见 `prop.left-exact-iff-R0`。

删除增广后 $H_0(P_\bullet)\cong M$，高次同调为零。因此删除消解正合当且仅当 $M=0$。保留增广时把 $M$ 放在负一次。

上链群 $\operatorname{Hom}_R(P_n,N)$ 位于次数 $n$，余微分为 $f\mapsto fd_{n+1}$。张量积则保留链复形的下标方向。
