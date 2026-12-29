# 复合 Kan 延拓与层化的伴随
`imp.continuous-functor-adjoint` · 推出 · strong 边 · 根 `../`

`def.continuous-functor` 连续函子（景之间） + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `thm.sheafification` 层化 + `lem.yoneda` 米田引理 → `prop.continuous-functor-adjoint` 连续函子的层逆像

记 $\hat g^{-1}$ 为预层的预复合，$i'$ 为 $\mathcal C'$ 上层到预层的含入。由 `thm.induced-topos-morphism`，沿 $g^{\mathrm{op}}$ 的左 Kan 延拓左伴随于 $\hat g^{-1}$。按 `def.continuous-functor`，对 $\mathcal C'$ 上的层 $H$，预层 $\hat g^{-1}(i'H)$ 就是层 $f_*H$。于是对 $\mathcal C$ 上的层 $F$，由 `thm.sheafification` 与层含入预层的全忠实性，有
$$\begin{aligned}\operatorname{Hom}(a'\operatorname{Lan}_{g^{\mathrm{op}}}(iF),H)&\cong\operatorname{Hom}(\operatorname{Lan}_{g^{\mathrm{op}}}(iF),i'H)\\&\cong\operatorname{Hom}(iF,\hat g^{-1}(i'H))\\&\cong\operatorname{Hom}(F,f_*H).\end{aligned}$$
这些双射对 $F,H$ 都自然，给出所求的伴

> 续见 proofs/imp.continuous-functor-adjoint.2.md
