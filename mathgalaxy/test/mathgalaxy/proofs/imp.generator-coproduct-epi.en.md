# imp.generator-coproduct-epi · implication · draft translation

def.generator + def.product + def.mono ⇒ prop.generator-coproduct-epi

Taking the coproduct over all morphisms

By `def.generator`, if $G$ is a generator, take $I=\operatorname{Hom}(G,M)$. Define $e:\coprod_{u\in I}G\to M$ on the component indexed by $u$ to be $u$. If $f,g:M\to N$ satisfy $fe=ge$, precompose with each coproduct inclusion to obtain $fu=gu$ for every $u:G\to M$. Generation gives $f=g$, and by `def.mono`, $e$ is epic.

> continued in proofs/imp.generator-coproduct-epi.en.2.md
