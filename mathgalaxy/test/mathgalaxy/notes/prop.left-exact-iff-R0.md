# 左正合性与 R⁰　`prop.left-exact-iff-R0`　·　说明
根 `../`

构造比较态射只用加法性。左正合性保证它可逆。反向只需某个自然同构，逐对象任取的同构未必能识别正合列中的箭头。

例如在有足够多内射对象的阿贝尔范畴中，固定 $M$，对左正合的协变函子 $\operatorname{Hom}(M,-)$ 取右导出，零次给出 $\operatorname{Ext}^0(M,N)\cong\operatorname{Hom}(M,N)$。这里 $M,N$ 都是放在零次的对象。若改为固定 $N$，则 $\operatorname{Hom}(-,N)$ 反变，在反范畴中用内射消解等于在原范畴中用投射消解，此时要求原范畴有足够多投射对象。

对含幺环 $R$，固定右 $R$-模 $U$，将右正合的张量函子 $U\otimes_R-$ 左导出，在左 $R$-模 $V$ 上求值，零次给出 $\operatorname{Tor}_0^R(U,V)\cong U\otimes_R V$。
