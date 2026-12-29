# 由相容局部积粘合，再搬回指定纤维
`imp.bundle-structure-from-trivializations` · 推出 · strong 边 · 根 `../`

`def.vector-bundle` 向量丛 + `def.transition-function` 转移函数 + `prop.structure-group-associated` 由转移函数粘合主丛 → `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛

由定义，$G_{\alpha\alpha}=I$ 且三重交上 $G_{\alpha\beta}G_{\beta\gamma}=G_{\alpha\gamma}$，并且换图 $(p,v)\mapsto(p,G_{\alpha\beta}(p)v)$ 光滑，其反向换图由 $G_{\beta\alpha}$ 给出，也是光滑的。由 `prop.structure-group-associated` 的粘合构造，将这些局部积粘成光滑向量丛 $Q$。对 $v\in F_p$，令其对应于 $(p,L_{\alpha,p}v)$ 在 $Q$ 中的等价类；换用另一指标时等价类不变，每个纤维上的坐标为线性同构，故这给出保持底点的双射 $F\to Q$。将 $Q$ 的拓扑与光滑结构沿双射搬回，所得局部平凡化正是指定的各 $L_\alpha$。指定的局部平凡化覆盖全空间，拓扑由这些局部积的开集决定，光滑图册也由它们和

> 续见 proofs/imp.bundle-structure-from-trivializations.2.md
