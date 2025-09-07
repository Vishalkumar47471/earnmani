"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  User,
  Wallet,
  Home,
  Trophy,
  Edit,
  Settings,
  Users,
  Award,
  Bell,
  Zap,
  BarChart3,
  Calendar,
  Gamepad2,
  ShoppingCart,
  Share2,
  Plus,
} from "lucide-react"

import { AuthProvider, useAuth } from "@/components/auth/auth-context"
import LoginForm from "@/components/auth/login-form"
import SignupForm from "@/components/auth/signup-form"
import ForgotPassword from "@/components/auth/forgot-password"
import EmailVerification from "@/components/auth/email-verification"

import SpinWheel from "@/components/games/spin-wheel"
import ScratchCard from "@/components/games/scratch-card"
import QuizGame from "@/components/games/quiz-game"
import MemoryGame from "@/components/games/memory-game"
import SnakeGame from "@/components/games/snake-game"
import Puzzle2048 from "@/components/games/puzzle-2048"
import SlotMachine from "@/components/games/slot-machine"
import LudoGame from "@/components/games/ludo-game"
import AdditionalGames from "@/components/games/additional-games"

import WithdrawalForm, { type WithdrawalRequest } from "@/components/wallet/withdrawal-form"
import WithdrawalHistory, { type WithdrawalTransaction } from "@/components/wallet/withdrawal-history"

import EditProfile from "@/components/profile/edit-profile"
import UserAchievements from "@/components/profile/user-achievements"
import ReferralSystem from "@/components/profile/referral-system"
import AccountSettings from "@/components/profile/account-settings"

import Leaderboard from "@/components/features/leaderboard"
import Tournaments from "@/components/features/tournaments"
import VIPMembership from "@/components/features/vip-membership"
import SocialFeatures from "@/components/features/social-features"

import GameStatistics from "@/components/advanced/game-statistics"
import PowerUps from "@/components/advanced/power-ups"
import SeasonalEvents from "@/components/advanced/seasonal-events"
import MiniGames from "@/components/advanced/mini-games"

import PremiumStore from "@/components/monetization/premium-store"
import SocialLinks from "@/components/social/social-links"

interface GameCard {
  id: string
  name: string
  nameHindi: string
  icon: string
  color: string
  cost: number
  maxWin: number
  description: string
}

const games: GameCard[] = [
  {
    id: "spinWheel",
    name: "Spin Wheel",
    nameHindi: "लकी व्हील",
    icon: "🎡",
    color: "bg-purple-600",
    cost: 10,
    maxWin: 100,
    description: "Win up to 100 coins",
  },
  {
    id: "scratchCard",
    name: "Scratch Card",
    nameHindi: "स्क्रैच कार्ड",
    icon: "🎫",
    color: "bg-amber-600",
    cost: 5,
    maxWin: 50,
    description: "Instant rewards",
  },
  {
    id: "quizGame",
    name: "Quiz Game",
    nameHindi: "सवाल-जवाब",
    icon: "❓",
    color: "bg-blue-600",
    cost: 0,
    maxWin: 25,
    description: "Test your knowledge",
  },
  {
    id: "memoryGame",
    name: "Memory Game",
    nameHindi: "याददाश्त गेम",
    icon: "🎴",
    color: "bg-green-600",
    cost: 5,
    maxWin: 30,
    description: "Match pairs",
  },
  {
    id: "snakeGame",
    name: "Snake Game",
    nameHindi: "साँप वाला गेम",
    icon: "🐍",
    color: "bg-red-600",
    cost: 0,
    maxWin: 20,
    description: "Classic snake",
  },
  {
    id: "puzzleGame",
    name: "2048 Puzzle",
    nameHindi: "नंबर गेम",
    icon: "🧩",
    color: "bg-indigo-600",
    cost: 0,
    maxWin: 40,
    description: "Number game",
  },
  {
    id: "slotMachine",
    name: "Slot Machine",
    nameHindi: "स्लॉट मशीन",
    icon: "🎰",
    color: "bg-pink-600",
    cost: 15,
    maxWin: 200,
    description: "Try your luck",
  },
  {
    id: "ludoGame",
    name: "Ludo Game",
    nameHindi: "लूडो",
    icon: "🎲",
    color: "bg-teal-600",
    cost: 20,
    maxWin: 80,
    description: "Classic board game",
  },
]

function AuthScreen() {
  const [authView, setAuthView] = useState<"login" | "signup" | "forgot">("login")

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-[#ff8c00]">CashReward</h1>
          <p className="text-gray-400">Khelo aur jeeto coins!</p>
        </div>

        {authView === "login" && (
          <LoginForm onSwitchToSignup={() => setAuthView("signup")} onForgotPassword={() => setAuthView("forgot")} />
        )}

        {authView === "signup" && <SignupForm onSwitchToLogin={() => setAuthView("login")} />}

        {authView === "forgot" && <ForgotPassword onBack={() => setAuthView("login")} />}
      </div>
    </div>
  )
}

function MainApp() {
  const { user, updateUser, logout } = useAuth()
  const [currentTab, setCurrentTab] = useState("home")
  const [profileView, setProfileView] = useState("overview")
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [showWithdrawalForm, setShowWithdrawalForm] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [activeBoosters, setActiveBoosters] = useState<any[]>([])
  const [userDailyStats, setUserDailyStats] = useState({
    gamesPlayedToday: 0,
    coinsEarnedToday: 0,
    referralsToday: 0,
    loginStreak: user?.loginStreak || 1,
  })
  const [withdrawalHistory, setWithdrawalHistory] = useState<WithdrawalTransaction[]>([])
  const [showGameStats, setShowGameStats] = useState(false)
  const [showPowerUps, setShowPowerUps] = useState(false)
  const [showSeasonalEvents, setShowSeasonalEvents] = useState(false)
  const [showMiniGames, setShowMiniGames] = useState(false)
  const [activePowerUps, setActivePowerUps] = useState<any[]>([])
  const [showAdditionalGames, setShowAdditionalGames] = useState(false)
  const [showPremiumStore, setShowPremiumStore] = useState(false)
  const [showSocialLinks, setShowSocialLinks] = useState(false)

  if (!user) return null

  const openGame = (gameId: string) => {
    setSelectedGame(gameId)
  }

  const closeGame = () => {
    setSelectedGame(null)
  }

  const handleWin = (amount: number) => {
    const currentMultiplier = activeBoosters.reduce((total, booster) => total * booster.multiplier, 1)
    const finalAmount = Math.floor(amount * currentMultiplier)

    updateUser({
      balance: user.balance + finalAmount,
      totalEarnings: user.totalEarnings + (finalAmount > 0 ? finalAmount : 0),
      gamesPlayed: user.gamesPlayed + (finalAmount !== 0 ? 1 : 0),
    })

    // Update daily stats
    setUserDailyStats((prev) => ({
      ...prev,
      gamesPlayedToday: prev.gamesPlayedToday + 1,
      coinsEarnedToday: prev.coinsEarnedToday + (finalAmount > 0 ? finalAmount : 0),
    }))
  }

  const handleWithdrawal = (request: WithdrawalRequest) => {
    const newTransaction: WithdrawalTransaction = {
      id: Date.now().toString(),
      amount: request.amount,
      method: request.method,
      status: "pending",
      requestDate: new Date(),
      details: request.details,
    }

    setWithdrawalHistory((prev) => [newTransaction, ...prev])
    updateUser({ balance: user.balance - request.amount })

    alert("Withdrawal request submitted successfully! You will receive confirmation within 1-3 business days.")
  }

  const claimDailyBonus = () => {
    handleWin(50)
    alert("Daily bonus claimed! You received 50 coins.")
  }

  const handleProfileUpdate = (updatedUser: any) => {
    updateUser(updatedUser)
  }

  const handleSettingsSave = (settings: any) => {
    console.log("Settings saved:", settings)
  }

  const renderGameModal = () => {
    if (!selectedGame) return null

    const gameProps = {
      onClose: closeGame,
      onWin: handleWin,
      userBalance: user.balance,
    }

    switch (selectedGame) {
      case "spinWheel":
        return <SpinWheel {...gameProps} />
      case "scratchCard":
        return <ScratchCard {...gameProps} />
      case "quizGame":
        return <QuizGame onClose={closeGame} onWin={handleWin} userBalance={user.balance} />
      case "memoryGame":
        return <MemoryGame {...gameProps} />
      case "snakeGame":
        return <SnakeGame onClose={closeGame} onWin={handleWin} userBalance={user.balance} />
      case "puzzleGame":
        return <Puzzle2048 onClose={closeGame} onWin={handleWin} userBalance={user.balance} />
      case "slotMachine":
        return <SlotMachine {...gameProps} />
      case "ludoGame":
        return <LudoGame {...gameProps} />
      default:
        return null
    }
  }

  const handlePurchaseBooster = (booster: any) => {
    if (user.balance >= booster.cost) {
      const endTime = new Date(Date.now() + booster.duration * 60 * 1000)
      const newBooster = {
        id: booster.id,
        endTime,
        multiplier: booster.multiplier,
      }

      setActiveBoosters((prev) => [...prev, newBooster])
      updateUser({ balance: user.balance - booster.cost })

      // Auto-remove booster when expired
      setTimeout(
        () => {
          setActiveBoosters((prev) => prev.filter((b) => b.id !== booster.id))
        },
        booster.duration * 60 * 1000,
      )
    }
  }

  const handleClaimDailyReward = (coins: number) => {
    updateUser({
      balance: user.balance + coins,
      totalEarnings: user.totalEarnings + coins,
      lastDailyReward: new Date(),
      loginStreak: (user.loginStreak || 0) + 1,
    })
  }

  const handleClaimTaskReward = (taskId: string, reward: number) => {
    updateUser({
      balance: user.balance + reward,
      totalEarnings: user.totalEarnings + reward,
    })
  }

  const handleJoinTournament = (tournament: any) => {
    if (user.balance >= tournament.entryFee) {
      updateUser({ balance: user.balance - tournament.entryFee })
      alert(`Successfully joined ${tournament.name}! Good luck!`)
    }
  }

  const handleVIPUpgrade = (tier: any) => {
    alert(`Upgraded to ${tier.name}! Enjoy your new benefits.`)
  }

  const handlePowerUpPurchase = (powerUp: any) => {
    if (user.balance >= powerUp.cost) {
      const endTime = new Date(Date.now() + powerUp.duration * 60 * 1000)
      const newPowerUp = {
        ...powerUp,
        endTime,
      }

      setActivePowerUps((prev) => [...prev, newPowerUp])
      updateUser({ balance: user.balance - powerUp.cost })

      // Auto-remove power-up when expired
      if (powerUp.duration > 0) {
        setTimeout(
          () => {
            setActivePowerUps((prev) => prev.filter((p) => p.id !== powerUp.id))
          },
          powerUp.duration * 60 * 1000,
        )
      }
    }
  }

  const handleJoinEvent = (event: any) => {
    alert(`Joined ${event.name}! Check your rewards in the events tab.`)
  }

  const handlePlayMiniGame = (game: any) => {
    if (user.balance >= game.cost) {
      updateUser({ balance: user.balance - game.cost })
      // Simulate mini-game result
      const won = Math.random() > 0.4
      if (won) {
        const reward = Math.floor(Math.random() * game.maxWin) + 1
        setTimeout(() => {
          handleWin(reward)
          alert(`You won ${reward} coins in ${game.name}!`)
        }, 1000)
      } else {
        alert(`Better luck next time in ${game.name}!`)
      }
    }
  }

  const renderTabContent = () => {
    switch (currentTab) {
      case "home":
        return (
          <div className="space-y-6">
            {/* Email Verification Banner */}
            {!user.isEmailVerified && (
              <div className="mb-4">
                <EmailVerification />
              </div>
            )}

            <div className="bg-[#1e1e1e] p-4 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Your Balance</p>
                <p className="text-3xl font-bold text-white">{user.balance} Coins</p>
              </div>
              <button
                onClick={() => setShowWithdrawalForm(true)}
                className="bg-white text-black font-semibold px-6 py-2 rounded-lg btn"
              >
                Withdraw
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setShowPremiumStore(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-lg text-center cursor-pointer hover:opacity-90 transition-opacity"
              >
                <ShoppingCart className="w-6 h-6 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-sm text-white">Premium Store</h4>
                <p className="text-xs text-white opacity-90">Buy coins & power-ups</p>
              </button>
              <button
                onClick={() => setShowSocialLinks(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-lg text-center cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Share2 className="w-6 h-6 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-sm text-white">Follow Us</h4>
                <p className="text-xs text-white opacity-90">Social media links</p>
              </button>
            </div>

            <section>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-semibold text-white">Daily Tasks</h2>
                  <p className="text-sm text-gray-400 mb-4">Complete tasks to get rewards.</p>
                </div>
                <p className="text-sm text-gray-400">
                  Ads Left: <span>5</span>
                </p>
              </div>
              <div className="space-y-3">
                <div className="bg-orange-500 p-3 rounded-lg flex items-center justify-between text-black">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">🤩</span>
                    <div>
                      <h3 className="font-bold">Watch Short Ad</h3>
                      <p className="text-xs font-medium">Rewarded Interstitial</p>
                    </div>
                  </div>
                  <button className="bg-white text-orange-500 font-bold px-6 py-2 rounded-lg text-sm btn">Claim</button>
                </div>
                <div className="bg-[#1e1e1e] p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">😎</span>
                    <div>
                      <h3 className="font-semibold text-white">Click for Reward</h3>
                      <p className="text-xs text-gray-400">Rewarded Popup</p>
                    </div>
                  </div>
                  <button className="bg-white text-black font-bold px-6 py-2 rounded-lg text-sm btn">Claim</button>
                </div>
                <div className="bg-[#1e1e1e] p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">👀</span>
                    <div>
                      <h3 className="font-semibold text-white">Watch a Video</h3>
                      <p className="text-xs text-gray-400">In-App Interstitial</p>
                    </div>
                  </div>
                  <button
                    className="bg-gray-700 text-white font-bold px-6 py-2 rounded-lg text-sm btn"
                    onClick={() => setCurrentTab("games")}
                  >
                    Start
                  </button>
                </div>
                <div className="bg-[#1e1e1e] p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">🎮</span>
                    <div>
                      <h3 className="font-semibold text-white">Play Mini App</h3>
                      <p className="text-xs text-white opacity-90">Get a big reward!</p>
                    </div>
                  </div>
                  <button
                    className="bg-blue-500 text-white font-bold px-6 py-2 rounded-lg text-sm btn"
                    onClick={() => setCurrentTab("games")}
                  >
                    Play
                  </button>
                </div>
              </div>
            </section>

            {/* Games Grid */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <Trophy className="w-6 h-6" />
                Games
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {games.map((game) => (
                  <Card
                    key={game.id}
                    className={`p-4 cursor-pointer hover:scale-105 transition-transform ${game.color} text-white`}
                    onClick={() => openGame(game.id)}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{game.icon}</div>
                      <h4 className="font-semibold text-sm">{game.name}</h4>
                      <p className="text-xs opacity-90 mb-2">{game.nameHindi}</p>
                      <p className="text-xs opacity-80">{game.description}</p>
                      <div className="mt-2 flex justify-between text-xs">
                        <span>Cost: {game.cost} coins</span>
                        <span>Win: {game.maxWin} coins</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <button
                onClick={() => setShowAdditionalGames(true)}
                className="w-full mt-4 bg-gradient-to-r from-green-600 to-teal-600 p-4 rounded-lg text-center cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Plus className="w-6 h-6 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-white">15 More Games</h4>
                <p className="text-xs text-white opacity-90">Discover additional earning games</p>
              </button>
            </div>

            {/* Advanced Features Section */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <Zap className="w-6 h-6" />
                Advanced Features
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowGameStats(true)}
                  className="bg-[#1e1e1e] p-3 rounded-lg text-center cursor-pointer hover:bg-[#2c2c2c] transition-colors"
                >
                  <BarChart3 className="w-6 h-6 text-[#ff8c00] mx-auto mb-2" />
                  <h4 className="font-semibold text-sm text-white">Statistics</h4>
                  <p className="text-xs text-gray-400">Game analytics</p>
                </button>
                <button
                  onClick={() => setShowPowerUps(true)}
                  className="bg-[#1e1e1e] p-3 rounded-lg text-center cursor-pointer hover:bg-[#2c2c2c] transition-colors"
                >
                  <Zap className="w-6 h-6 text-[#ff8c00] mx-auto mb-2" />
                  <h4 className="font-semibold text-sm text-white">Power-Ups</h4>
                  <p className="text-xs text-gray-400">Boost your games</p>
                </button>
                <button
                  onClick={() => setShowSeasonalEvents(true)}
                  className="bg-[#1e1e1e] p-3 rounded-lg text-center cursor-pointer hover:bg-[#2c2c2c] transition-colors"
                >
                  <Calendar className="w-6 h-6 text-[#ff8c00] mx-auto mb-2" />
                  <h4 className="font-semibold text-sm text-white">Events</h4>
                  <p className="text-xs text-gray-400">Seasonal rewards</p>
                </button>
                <button
                  onClick={() => setShowMiniGames(true)}
                  className="bg-[#1e1e1e] p-3 rounded-lg text-center cursor-pointer hover:bg-[#2c2c2c] transition-colors"
                >
                  <Gamepad2 className="w-6 h-6 text-[#ff8c00] mx-auto mb-2" />
                  <h4 className="font-semibold text-sm text-white">Mini Games</h4>
                  <p className="text-xs text-gray-400">Quick rewards</p>
                </button>
              </div>
            </div>
          </div>
        )

      case "games":
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-center mb-4 text-white">Earning Games</h2>
            <p className="text-center text-gray-400 mb-6">Khelo aur jeeto coins!</p>

            <div className="grid grid-cols-2 gap-4">
              {games.map((game) => (
                <div
                  key={game.id}
                  className={`${game.color} p-3 rounded-lg text-center cursor-pointer btn`}
                  onClick={() => openGame(game.id)}
                >
                  <div className="text-3xl mb-2">{game.icon}</div>
                  <h3 className="font-semibold text-white">{game.name}</h3>
                  <p className="text-xs text-white opacity-90">{game.nameHindi}</p>
                  <p className="text-xs text-white opacity-80">{game.description}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAdditionalGames(true)}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 p-4 rounded-lg text-center cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Plus className="w-6 h-6 text-white mx-auto mb-2" />
              <h4 className="font-semibold text-white">15 More Games Available</h4>
              <p className="text-xs text-white opacity-90">Click to explore additional games</p>
            </button>
          </div>
        )

      case "wallet":
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-center text-white">Mera Wallet</h2>
            <div className="bg-[#1e1e1e] p-4 rounded-lg">
              <h3 className="font-semibold mb-3 text-white">Earnings Withdraw Karein</h3>
              <p className="text-sm text-gray-400 mb-1">
                Current Balance: <span className="font-bold text-[#ff8c00]">{user.balance} Coins</span>
              </p>
              <p className="text-sm text-gray-400 mb-2">Minimum Withdrawal: 500 Coins</p>
              <p className="text-sm text-gray-400 mb-4 font-semibold">1000 coins = ₹1 INR</p>

              <input
                type="number"
                placeholder="Coin amount daalein"
                className="w-full p-3 rounded-lg bg-[#2c2c2c] border border-[#444] text-white mb-3"
              />
              <select className="w-full p-3 rounded-lg bg-[#2c2c2c] border border-[#444] text-white mb-3">
                <option>UPI Payment</option>
                <option>Bank Transfer</option>
                <option>Paytm Wallet</option>
              </select>

              <button className="w-full p-3 rounded-lg bg-[#ff8c00] text-[#121212] font-bold mt-3 btn-accent">
                Request Withdrawal
              </button>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-white">Withdrawal History</h3>
              <WithdrawalHistory transactions={withdrawalHistory} />
            </div>
          </div>
        )

      case "leaderboard":
        return <Leaderboard currentUser={user} />

      case "tournaments":
        return <Tournaments userBalance={user.balance} onJoinTournament={handleJoinTournament} />

      case "vip":
        return (
          <VIPMembership
            userSpending={user.totalEarnings || 0}
            currentTier={user.vipTier || 0}
            onUpgrade={handleVIPUpgrade}
          />
        )

      case "social":
        return <SocialFeatures currentUser={user} />

      case "profile":
        return (
          <div className="space-y-6">
            {/* Profile Header */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt="Profile" />
                  <AvatarFallback className="text-2xl">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-xl font-bold">{user.name}</h2>
                    <Button size="sm" variant="outline" onClick={() => setShowEditProfile(true)}>
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                  <p className="text-muted-foreground mb-2">{user.email}</p>
                  {user.bio && <p className="text-sm">{user.bio}</p>}
                  {user.location && <p className="text-sm text-muted-foreground mt-1">📍 {user.location}</p>}
                </div>
              </div>

              {/* Profile Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{user.gamesPlayed}</div>
                  <div className="text-sm text-muted-foreground">Games Played</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{user.totalEarnings}</div>
                  <div className="text-sm text-muted-foreground">Coins Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{user.referredUsers}</div>
                  <div className="text-sm text-muted-foreground">Referrals</div>
                </div>
              </div>
            </Card>

            {/* Profile Navigation */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              <Button
                variant={profileView === "overview" ? "default" : "outline"}
                size="sm"
                onClick={() => setProfileView("overview")}
              >
                <User className="w-4 h-4 mr-2" />
                Overview
              </Button>
              <Button
                variant={profileView === "achievements" ? "default" : "outline"}
                size="sm"
                onClick={() => setProfileView("achievements")}
              >
                <Award className="w-4 h-4 mr-2" />
                Achievements
              </Button>
              <Button
                variant={profileView === "referral" ? "default" : "outline"}
                size="sm"
                onClick={() => setProfileView("referral")}
              >
                <Users className="w-4 h-4 mr-2" />
                Referrals
              </Button>
              <Button
                variant={profileView === "settings" ? "default" : "outline"}
                size="sm"
                onClick={() => setProfileView("settings")}
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>

            {/* Profile Content */}
            {profileView === "overview" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-white">Account Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Member Since</span>
                      <span>{user.joinDate.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span>{user.phone || "Not provided"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Balance</span>
                      <span className="font-semibold">{user.balance} coins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Withdrawn</span>
                      <span>{user.totalWithdrawn} coins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email Status</span>
                      <span className={user.isEmailVerified ? "text-green-600" : "text-yellow-600"}>
                        {user.isEmailVerified ? "Verified" : "Pending"}
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-white">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" onClick={() => setCurrentTab("wallet")}>
                      <Wallet className="w-4 h-4 mr-2" />
                      View Wallet
                    </Button>
                    <Button variant="outline" onClick={() => setCurrentTab("home")}>
                      <Trophy className="w-4 h-4 mr-2" />
                      Play Games
                    </Button>
                    <Button variant="outline" onClick={() => setShowEditProfile(true)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button variant="destructive" onClick={logout}>
                      Logout
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {profileView === "achievements" && (
              <UserAchievements
                gamesPlayed={user.gamesPlayed}
                totalEarnings={user.totalEarnings}
                balance={user.balance}
              />
            )}

            {profileView === "referral" && (
              <ReferralSystem
                referralCode={user.referralCode}
                referredUsers={user.referredUsers}
                referralEarnings={user.referralEarnings}
              />
            )}

            {profileView === "settings" && <AccountSettings onSave={handleSettingsSave} />}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sticky top-0 bg-[#121212] bg-opacity-80 backdrop-blur-md z-10">
        <h1 className="text-xl font-bold text-white">CashReward</h1>
        <div className="flex items-center space-x-4">
          <div className="relative cursor-pointer">
            <Bell className="w-6 h-6 text-white" />
            <div className="notification-dot"></div>
          </div>
          <User className="w-6 h-6 cursor-pointer text-white" onClick={() => setCurrentTab("profile")} />
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-20">{renderTabContent()}</main>

      <nav className="fixed bottom-0 left-0 right-0 bg-[#1e1e1e] grid grid-cols-5 items-center text-center py-2">
        <button
          onClick={() => setCurrentTab("home")}
          className={`nav-link flex flex-col items-center ${
            currentTab === "home" ? "text-[#ff8c00]" : "text-gray-400"
          }`}
        >
          <Home className="w-5 h-5 mb-1" />
          <span className="text-xs">Home</span>
        </button>
        <button
          onClick={() => setCurrentTab("games")}
          className={`nav-link flex flex-col items-center ${
            currentTab === "games" ? "text-[#ff8c00]" : "text-gray-400"
          }`}
        >
          <Trophy className="w-5 h-5 mb-1" />
          <span className="text-xs">Games</span>
        </button>
        <button
          onClick={() => setCurrentTab("wallet")}
          className={`nav-link flex flex-col items-center ${
            currentTab === "wallet" ? "text-[#ff8c00]" : "text-gray-400"
          }`}
        >
          <Wallet className="w-5 h-5 mb-1" />
          <span className="text-xs">Wallet</span>
        </button>
        <button
          onClick={() => setShowPremiumStore(true)}
          className={`nav-link flex flex-col items-center ${showPremiumStore ? "text-[#ff8c00]" : "text-gray-400"}`}
        >
          <ShoppingCart className="w-5 h-5 mb-1" />
          <span className="text-xs">Store</span>
        </button>
        <button
          onClick={() => setCurrentTab("profile")}
          className={`nav-link flex flex-col items-center ${
            currentTab === "profile" ? "text-[#ff8c00]" : "text-gray-400"
          }`}
        >
          <User className="w-5 h-5 mb-1" />
          <span className="text-xs">Profile</span>
        </button>
      </nav>

      {renderGameModal()}

      {showWithdrawalForm && (
        <WithdrawalForm
          userBalance={user.balance}
          onWithdraw={handleWithdrawal}
          onClose={() => setShowWithdrawalForm(false)}
        />
      )}

      {showEditProfile && (
        <EditProfile user={user} onSave={handleProfileUpdate} onClose={() => setShowEditProfile(false)} />
      )}

      {showGameStats && <GameStatistics onClose={() => setShowGameStats(false)} userStats={userDailyStats} />}

      {showPowerUps && (
        <PowerUps
          onClose={() => setShowPowerUps(false)}
          userBalance={user.balance}
          onPurchase={handlePowerUpPurchase}
          activePowerUps={activePowerUps}
        />
      )}

      {showSeasonalEvents && (
        <SeasonalEvents onClose={() => setShowSeasonalEvents(false)} onJoinEvent={handleJoinEvent} />
      )}

      {showMiniGames && <MiniGames onClose={() => setShowMiniGames(false)} onPlayMiniGame={handlePlayMiniGame} />}

      {showAdditionalGames && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#121212] p-4 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">More Games</h2>
              <button onClick={() => setShowAdditionalGames(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            <AdditionalGames
              balance={user.balance}
              onBalanceChange={(newBalance) => updateUser({ balance: newBalance })}
            />
          </div>
        </div>
      )}

      {showPremiumStore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#121212] p-4 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Premium Store</h2>
              <button onClick={() => setShowPremiumStore(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            <PremiumStore />
          </div>
        </div>
      )}

      {showSocialLinks && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#121212] p-4 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">Follow Us</h2>
              <button onClick={() => setShowSocialLinks(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            <SocialLinks />
          </div>
        </div>
      )}
    </div>
  )
}

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading CashReward...</p>
        </div>
      </div>
    )
  }

  return isAuthenticated ? <MainApp /> : <AuthScreen />
}

export default function GamingApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
