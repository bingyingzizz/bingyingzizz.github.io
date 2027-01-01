# 将一般内射对象判据的第 (1)、(2)、(4) 条用于左模范畴
`imp.injective-splitting` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.injective-module` 内射模 + `prop.injective-criterion` 内射对象的判据 → `prop.injective-splitting` 内射的单射可裂

由 `prop.module-category-properties`，含幺环 $R$ 的左模范畴是阿贝尔范畴。由 `def.injective-module`，内射左模正是其中的内射对象；其中的单态射、收缩和短正合列就是相应的模同态及短正合列。于是 `prop.injective-criterion` 的第 (1)、(2)、(4) 条直接给出这里的第 1、2、3 条等价。其推出构造在左模范畴中可具体写为 $(I\oplus B)/\{(f(a),-i(a)):a\in A\}$，与一般证明所用余核相同。

> 内射模可以是真子模，但每次嵌入都使它成为直和项。
