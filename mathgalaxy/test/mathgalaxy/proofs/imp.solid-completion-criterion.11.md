# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

**导出反射及本质像。** 无界复形仍可用 $K$-投射消解。具体地，从 $0\to C$ 开始，给定 $P_n\to C$，向 $P_n$ 添加生成元的移位，使其商为这些移位的直和。对锥中每个从生成元到次数 $r$ 的闭链 $(c,p)$ 的映射，添加一个次数 $r$ 的生成元，其微分为 $-p$，到 $C$ 的像为 $c$。这里锥微分取 $(dc+f(p),-dp)$，故这给出链映射，且原闭链变成边界。投射性和生成性保证锥的上同调在下一步

> 续见 proofs/imp.solid-completion-criterion.12.md
