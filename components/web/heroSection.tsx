"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Target, BookOpen, Users, Sparkles, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "../ui/themeToggle";

const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-600 p-2 dark:bg-blue-500">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">StudyPlanner</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/features" 
              className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
            >
              Features
            </Link>
            <Link 
              href="/pricing" 
              className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
            >
              Pricing
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
            >
              About
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link 
              href="/login" 
              className="hidden md:inline text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
            >
              Sign In
            </Link>
            <Button asChild className="rounded-full px-6">
              <Link href="/register">Get Started</Link>
            </Button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-600 dark:text-gray-300" />
              ) : (
                <Menu className="h-6 w-6 text-gray-600 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden mt-4 space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4"
          >
            <Link 
              href="/features" 
              className="block text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="/pricing" 
              className="block text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link 
              href="/about" 
              className="block text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/login" 
              className="block text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign In
            </Link>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-900/30 px-4 py-2">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Smart Study Planning
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              Organize Your
              <span className="block text-blue-600 dark:text-blue-400">Learning Journey</span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Transform your study habits with intelligent planning, progress tracking, 
              and personalized recommendations. Achieve your academic goals faster.
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-2">
                  <CalendarDays className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Smart Scheduling</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-100 dark:bg-purple-900/30 p-2">
                  <Target className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Goal Tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-100 dark:bg-green-900/30 p-2">
                  <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Progress Analytics</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-orange-100 dark:bg-orange-900/30 p-2">
                  <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Study Groups</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full px-8 text-base">
                <Link href="/register" className="flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 text-base dark:border-gray-600 dark:text-gray-300"
              >
                <Link href="/login">Sign In to Continue</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="pt-8">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Trusted by students worldwide</p>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">50K+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active Users</div>
                </div>
                <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">92%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Improved Grades</div>
                </div>
                <div className="h-8 w-px bg-gray-200 dark:bg-gray-700" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">4.9</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">User Rating</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Content - Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-6 md:p-8 shadow-2xl">
              <div className="absolute -top-4 -right-4 rounded-full bg-white dark:bg-gray-800 p-3 shadow-lg">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2">
                  <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">Weekly Study Plan</h3>
                    <p className="text-blue-100">October 23-29, 2023</p>
                  </div>
                  <div className="rounded-full bg-white/20 px-4 py-1">
                    <span className="text-sm font-medium text-white">85% Complete</span>
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="space-y-4">
                  {[
                    { subject: "Mathematics", progress: 90, color: "bg-green-400" },
                    { subject: "Physics", progress: 75, color: "bg-blue-400" },
                    { subject: "Computer Science", progress: 60, color: "bg-purple-400" },
                    { subject: "Literature", progress: 45, color: "bg-pink-400" },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-white">{item.subject}</span>
                        <span className="text-blue-100">{item.progress}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/20">
                        <div 
                          className={`h-full rounded-full ${item.color} transition-all duration-500`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4">
                  <div className="rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-xl md:text-2xl font-bold text-white">12</div>
                    <div className="text-xs text-blue-100">Hours This Week</div>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-xl md:text-2xl font-bold text-white">3</div>
                    <div className="text-xs text-blue-100">Goals Met</div>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm">
                    <div className="text-xl md:text-2xl font-bold text-white">A+</div>
                    <div className="text-xs text-blue-100">Current Grade</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -left-4 md:-left-6 rounded-xl bg-white dark:bg-gray-800 p-3 md:p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-100 dark:bg-blue-900/30 p-2">
                  <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Study Group</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">3 friends active</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-4 md:-right-6 rounded-xl bg-white dark:bg-gray-800 p-3 md:p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-2">
                  <CalendarDays className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Next Session</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Tomorrow, 2 PM</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-8">
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="rounded-lg bg-blue-600 dark:bg-blue-500 p-1">
                <BookOpen className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-gray-900 dark:text-white">StudyPlanner</span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center mb-4 md:mb-0">
              © 2023 StudyPlanner. Empowering students worldwide.
            </div>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                Privacy
              </Link>
              <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                Terms
              </Link>
              <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;