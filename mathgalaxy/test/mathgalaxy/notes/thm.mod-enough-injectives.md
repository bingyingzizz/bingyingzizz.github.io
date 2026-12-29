# 足够多内射对象　`thm.mod-enough-injectives`　·　说明
根 `../`

构造的关键在于区分两个求值映射的目标。记 $M^\vee=\operatorname{Hom}_{\mathbb Z}(M,\mathbb Q/\mathbb Z)$。把元素送到它在所有特征标下的取值，既可以看成映到二次对偶，也可以看成映到所有取值族组成的积
$$E=\prod_{\chi\in M^\vee}\mathbb Q/\mathbb Z.$$
需要用作内射阿贝尔群的是后者。二次对偶未必可除，例如 $\mathbb Z/2$ 的二次对偶仍同构于 $\mathbb Z/2$。

内射消解可用于计算右导出函子。更一般的存在定理见 `prop.grothendieck-enough-injectives`。
