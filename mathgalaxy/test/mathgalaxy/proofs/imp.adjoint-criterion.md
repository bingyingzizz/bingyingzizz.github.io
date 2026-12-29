# 用米田引理读出右伴随在态射上的作用
`imp.adjoint-criterion` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `ax.choice` 选择公理 + `def.adjoint` 伴随函子 + `def.representable` 表示函子 → `thm.right-adjoint-criterion` 右伴随存在的判据

**（$\Longrightarrow$）** 设 $F \dashv G$。则对每个 $Y \in \mathcal{D}$，

$$\operatorname{Hom}_{\mathcal{D}}(F(-), Y) \;\cong\; \operatorname{Hom}_{\mathcal{C}}(-, G(Y))$$

右边是可表示函子，所以左边可表示。∎

**（$\Longleftarrow$）** 在足够大的宇宙中用选择公理，给每个 $Y$ 固定一个 $G(Y) \in \mathcal{C}$ 与自然同构

$$\alpha_{Y} : \operatorname{Hom}_{\mathcal{D}}(F(-), Y) \longrightarrow \operatorname{Hom}_{\mathcal{C}}(-, G(Y))$$

下面确定 $G$ 在态射上的作用。给定 $g : Y \to Z$，考虑复合

> 续见 proofs/imp.adjoint-criterion.2.md
