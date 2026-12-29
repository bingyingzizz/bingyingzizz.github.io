# 有限积保持性使伴随提升到群对象
`imp.topos-abelian-lift` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `def.abelian-sheaf` 阿贝尔层 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随

逆像左正合，直像是右伴随，由 `thm.right-adjoint-preserves-limits` 保极限，故二者都保有限积，因而保群运算及其恒等式。伴随的单位与余单位在积上的分量由向各因子的投影确定，由自然性可知它们与加法、零元、取负相容。于是伴随限制到阿贝尔群对象。阿贝尔群对象的有限极限由底层的有限极限配上逐分量运算得到，故提升后的逆像仍保有限极限。它是左伴随，也保有限余极限。因此它既保核又保余核，从而正合。
