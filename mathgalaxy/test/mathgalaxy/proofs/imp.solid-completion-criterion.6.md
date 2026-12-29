# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

任取 $N\in\mathcal A$ 的生成元直和表示 $P_1\to P_0\to N\to0$。将各个 $X$ 换为 $F(X)$ 得 $P_i'$。因 $P_i'$ 在 $\mathcal B$ 中，原箭头与 $P_0\to P_0'$ 的复合唯一延拓为 $P_1'\to P_0'$。取其余核 $LN$，对任意 $M\in\mathcal B$ 取 Hom 即得 $\operatorname{Hom}(LN,M)\cong\operatorname{Hom}(N,jM)$。这给出与表示无关的反射，且单位在生成元上就是 $\eta_X$。自然性使其限制为 $F$，直和与余核表示决定保余极限的延拓

> 续见 proofs/imp.solid-completion-criterion.7.md
