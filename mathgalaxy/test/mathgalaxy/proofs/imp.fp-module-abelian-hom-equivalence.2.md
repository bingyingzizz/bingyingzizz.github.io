# 左模范畴的相同比较与有限自由表示
`imp.fp-module-abelian-hom-equivalence` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.finitely-presented-module` 有限可表示模 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据 → `prop.fp-module-abelian-hom-equivalence` 左模范畴的有限可表示条件与阿贝尔条件等价

再用已有 `prop.finitely-presented-module-criterion`，这也等价于存在有限非负整数 $m,n$ 和正合列
$$R^m\xrightarrow{d}R^n\xrightarrow{p}M\longrightarrow 0.$$
只要求 $p$ 满射且 $\operatorname{im}d=\ker p$，不要求 $d$ 单射。完整的两向证明由 `imp.finitely-presented-module-criterion` 给出：从有限自由表示把 Hom 写成有限方程的解集，逆向让恒等映射两次经滤过阶段分解。
