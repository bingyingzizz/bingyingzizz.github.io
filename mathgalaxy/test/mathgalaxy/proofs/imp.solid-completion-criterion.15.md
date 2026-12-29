# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

若 $C$ 本身局部，则 $C,TC$ 均局部，分别取这两者作 $E$ 便知 $u_C$ 可逆。反之单位可逆当然推出局部。由伴随三角恒等式，余单位经 $D(j)$ 后可逆，而 $j$ 正合且反映零对象，所以 $D(j)$ 反映同构，余单位可逆。故 $D(j)$ 全忠实，像恰为局部复形。像中复形的上同调都属于 $\mathcal B$，结合前面的逆向论证即得上同调判据。
