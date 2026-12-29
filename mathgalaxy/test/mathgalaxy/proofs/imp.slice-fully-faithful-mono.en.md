# imp.slice-fully-faithful-mono · implication · reviewed translation

def.mono + def.slice-category + def.ff-faithful ⇒ prop.slice-fully-faithful-mono

Using fullness to lift arrows in the slice

Postcomposition with $f$ acts on morphism sets by inclusion and is therefore faithful. Given $a:A\to Y$ and $b:B\to Y$, suppose $v:A\to B$ satisfies $fbv=fa$. If $f$ is monic we can cancel $f$ to get $bv=a$. Hence the functor is full.

Conversely, suppose the functor is full and $fg=fh$ for $g,h:A\to Y$. Then $h:(A,fg)\to(Y,f)$ is a morphism over $X$. Fullness lifts it to a morphism $(A,g)\to(Y,1_Y)$ with underlying arrow still $h$, so $1_Yh=g$. This proves monicity. Applying the result to the opposite category gives the criterion for epimorphisms.

[Chinese original](./imp.slice-fully-faithful-mono.md)
