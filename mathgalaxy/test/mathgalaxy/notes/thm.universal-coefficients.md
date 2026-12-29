# 万有系数定理　`thm.universal-coefficients`　·　说明
根 `../`

若 $A$ 作为 $R$-模平坦，则挠积项为零，因而 $H_n(C\otimes_R A)\cong H_n(C)\otimes_R A$。例如 $\mathbb Q$ 在 $\mathbb Z$ 上平坦。但域系数本身不足以保证这一点：取 $C$ 为 $\mathbb Z$ 在次数 $1,0$ 之间乘素数 $p$ 的复形，$A=\mathbb F_p$。此时 $H_1(C)=0$，张量后微分为零，故 $H_1(C\otimes A)=\mathbb F_p$，恰来自 $\operatorname{Tor}_1^{\mathbb Z}(\mathbb Z/p,\mathbb F_p)$。

上同调的相应短正合列使用 Ext 与 Hom，见 `thm.universal-coefficients-cohomology`。
