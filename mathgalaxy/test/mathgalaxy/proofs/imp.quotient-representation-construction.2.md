# 利用子表示的不变性把作用传到陪集
`imp.quotient-representation-construction` · 推出 · strong 边 · 根 `../`

`prop.quotient-vs-construction` 商空间运算与自然投影 + `def.subrepresentation` 子表示 + `prop.unital-representation-module` 含幺表示与左模的对应 + `prop.quotient-module-construction` 商模的运算与自然投影 + `def.representation-morphism` 表示同态 → `prop.quotient-representation-construction` 商表示的良定义与投影

若 $f(W)=0$，则 $v-v'\in W$ 推出 $f(v)=f(v')$，故 $\bar f(v+W)=f(v)$ 良定义。由陪集运算知它线性，由 $\bar f(av+W)=f(av)=af(v)$ 知它交织，群表示同理。投影满射保证 $\bar f$ 唯一。

若原代数表示含幺，单位元在商上仍作用为恒等。由含幺表示与左模的对应，$W$ 是子模，而商模的作用同样为 $a(v+W)=av+W$。
